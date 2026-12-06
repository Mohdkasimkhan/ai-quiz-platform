
import { Router } from 'express';
import { body, validationResult } from 'express-validator';
import mongoose from 'mongoose';

import Quiz from '../models/Quiz.js';
import Attempt from '../models/Attempt.js';
import auth from '../middleware/auth.js';
import { generateQuestions } from '../services/ai.js';

const router = Router();

const validateRequest = (req, res, next) => {
  const errors = validationResult(req);

  if (!errors.isEmpty()) {
    return res.status(400).json({
      message: errors.array()[0].msg,
    });
  }

  next();
};

// Get quizzes available to the logged-in user
router.get('/', auth, async (req, res, next) => {
  try {
    const quizzes = await Quiz.find({
      $or: [
        { isPublic: true },
        { createdBy: req.user.id },
      ],
    })
      .select('-questions.correctAnswer')
      .populate('createdBy', 'name')
      .sort({ createdAt: -1 });

    res.json({ quizzes });
  } catch (error) {
    next(error);
  }
});

// Create a manual quiz
router.post(
  '/',
  auth,
  [
    body('title').trim().notEmpty().withMessage('Quiz title is required.'),
    body('questions').isArray({ min: 1 }).withMessage('At least one question is required.'),
  ],
  validateRequest,
  async (req, res, next) => {
    try {
      const {
        title,
        description = '',
        category = 'General',
        difficulty = 'Medium',
        questions,
        isPublic = true,
      } = req.body;

      const quiz = await Quiz.create({
        title,
        description,
        category,
        difficulty,
        questions,
        isPublic,
        createdBy: req.user.id,
        source: 'manual',
      });

      res.status(201).json({
        quiz: {
          id: quiz.id,
          title: quiz.title,
        },
      });
    } catch (error) {
      next(error);
    }
  }
);

// Generate an AI quiz
router.post(
  '/generate',
  auth,
  [
    body('topic')
      .trim()
      .isLength({ min: 2, max: 120 })
      .withMessage('Topic must be between 2 and 120 characters.'),
  ],
  validateRequest,
  async (req, res) => {
    try {
      const { topic, difficulty } = req.body;

      const questions = await generateQuestions(req.body);

      const quiz = await Quiz.create({
        title: `${topic} Quiz`,
        description: 'AI-generated practice quiz',
        category: topic,
        difficulty: difficulty || 'Medium',
        questions,
        createdBy: req.user.id,
        source: 'ai',
      });

      res.status(201).json({
        quiz: {
          id: quiz.id,
          title: quiz.title,
          questions: quiz.questions.map(({ question, options }) => ({
            question,
            options,
          })),
        },
      });
    } catch (error) {
      res.status(502).json({
        message: error.message || 'AI generation failed.',
      });
    }
  }
);

// Get the logged-in user's quiz statistics
router.get('/stats/mine', auth, async (req, res, next) => {
  try {
    const [attempts, aggregate] = await Promise.all([
      Attempt.find({ user: req.user.id })
        .populate('quiz', 'title')
        .sort({ createdAt: -1 })
        .limit(20),

      Attempt.aggregate([
        {
          $match: {
            user: new mongoose.Types.ObjectId(req.user.id),
          },
        },
        {
          $group: {
            _id: null,
            totalAttempts: { $sum: 1 },
            averageScore: { $avg: '$percentage' },
            bestScore: { $max: '$percentage' },
          },
        },
      ]),
    ]);

    res.json({
      attempts,
      stats: aggregate[0] || {
        totalAttempts: 0,
        averageScore: 0,
        bestScore: 0,
      },
    });
  } catch (error) {
    next(error);
  }
});


// Get paginated quiz history for the logged-in user
router.get('/history', auth, async (req, res, next) => {
  try {
    const page = Number(req.query.page || 1);
    const limit = Number(req.query.limit || 10);

    if (
      !Number.isInteger(page) ||
      !Number.isInteger(limit) ||
      page < 1 ||
      limit < 1 ||
      limit > 50
    ) {
      return res.status(400).json({
        message: 'Invalid pagination parameters.',
      });
    }

    const skip = (page - 1) * limit;

    const [attempts, totalAttempts] = await Promise.all([
      Attempt.find({ user: req.user.id })
        .select('quiz score total percentage timeTakenSeconds createdAt')
        .populate('quiz', 'title category difficulty')
        .sort({ createdAt: -1 })
        .skip(skip)
        .limit(limit)
        .lean(),

      Attempt.countDocuments({ user: req.user.id }),
    ]);

    res.json({
      attempts,
      pagination: {
        currentPage: page,
        totalPages: Math.ceil(totalAttempts / limit),
        totalAttempts,
        limit,
      },
    });
  } catch (error) {
    next(error);
  }
});


// Get one quiz
router.get('/:id', auth, async (req, res, next) => {
  try {
    if (!mongoose.isValidObjectId(req.params.id)) {
      return res.status(400).json({ message: 'Invalid quiz ID.' });
    }

    const quiz = await Quiz.findOne({
      _id: req.params.id,
      $or: [
        { isPublic: true },
        { createdBy: req.user.id },
      ],
    });

    if (!quiz) {
      return res.status(404).json({ message: 'Quiz not found.' });
    }

    res.json({
      quiz: {
        id: quiz.id,
        title: quiz.title,
        description: quiz.description,
        category: quiz.category,
        difficulty: quiz.difficulty,
        questions: quiz.questions.map(({ question, options }) => ({
          question,
          options,
        })),
      },
    });
  } catch (error) {
    next(error);
  }
});

// Submit a quiz attempt
router.post('/:id/submit', auth, async (req, res, next) => {
  try {
    if (!mongoose.isValidObjectId(req.params.id)) {
      return res.status(400).json({ message: 'Invalid quiz ID.' });
    }

    const quiz = await Quiz.findOne({
      _id: req.params.id,
      $or: [
        { isPublic: true },
        { createdBy: req.user.id },
      ],
    });

    if (!quiz) {
      return res.status(404).json({ message: 'Quiz not found.' });
    }

    const submitted = req.body.answers;

    if (
      !Array.isArray(submitted) ||
      submitted.length !== quiz.questions.length ||
     submitted.some(
  (answer, index) =>
    typeof answer !== 'string' ||
    !quiz.questions[index].options.includes(answer)
)
    ) {
      return res.status(400).json({
        message: 'Please submit one valid answer for every question.',
      });
    }

    const timeTakenSeconds = Number(req.body.timeTakenSeconds);

    if (
      !Number.isFinite(timeTakenSeconds) ||
      timeTakenSeconds < 0
    ) {
      return res.status(400).json({
        message: 'Invalid time taken value.',
      });
    }

    const answers = quiz.questions.map((question, index) => {
      const selectedAnswer = submitted[index];

      return {
        questionIndex: index,
        selectedAnswer,
        isCorrect: selectedAnswer === question.correctAnswer,
      };
    });

    const score = answers.filter((answer) => answer.isCorrect).length;
    const total = quiz.questions.length;
    const percentage = Math.round((score / total) * 100);

    const attempt = await Attempt.create({
      user: req.user.id,
      quiz: quiz.id,
      answers,
      score,
      total,
      percentage,
      timeTakenSeconds,
    });

    res.status(201).json({
      result: {
        id: attempt.id,
        score,
        total,
        percentage,
        review: quiz.questions.map((question, index) => ({
          question: question.question,
          selectedAnswer: answers[index].selectedAnswer,
          correctAnswer: question.correctAnswer,
          isCorrect: answers[index].isCorrect,
          explanation: question.explanation,
        })),
      },
    });
  } catch (error) {
    next(error);
  }
});

export default router;
