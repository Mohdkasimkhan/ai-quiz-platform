
import { GoogleGenerativeAI } from '@google/generative-ai';

const MIN_QUESTIONS = 3;
const MAX_QUESTIONS = 15;
const DEFAULT_QUESTIONS = 8;

const ALLOWED_DIFFICULTIES = ['Easy', 'Medium', 'Hard'];

function validateInput({ topic, count, difficulty }) {
  const cleanTopic = String(topic || '').trim();

  if (!cleanTopic) {
    throw new Error('Please provide a quiz topic.');
  }

  const requestedCount = Number(count) || DEFAULT_QUESTIONS;
  const questionCount = Math.min(
    Math.max(Math.floor(requestedCount), MIN_QUESTIONS),
    MAX_QUESTIONS
  );

  const selectedDifficulty = ALLOWED_DIFFICULTIES.includes(difficulty)
    ? difficulty
    : 'Medium';

  return {
    topic: cleanTopic,
    count: questionCount,
    difficulty: selectedDifficulty,
  };
}


function validateQuestions(questions, expectedCount) {
  if (
    !Array.isArray(questions) ||
    questions.length !== expectedCount
  ) {
    throw new Error('AI returned an invalid number of questions.');
  }

  return questions.map((item) => {
    if (!item || typeof item !== 'object') {
      throw new Error('AI returned a malformed question.');
    }

    const cleanOptions = Array.isArray(item.options)
      ? item.options.map((option) =>
          typeof option === 'string' ? option.trim() : ''
        )
      : [];

    if (
      typeof item.question !== 'string' ||
      !item.question.trim() ||
      cleanOptions.length !== 4 ||
      cleanOptions.some((option) => !option) ||
      new Set(cleanOptions).size !== 4 ||
      typeof item.correctAnswer !== 'string' ||
      !cleanOptions.includes(item.correctAnswer.trim())
    ) {
      throw new Error('AI returned a malformed question.');
    }

    return {
      question: item.question.trim(),
      options: cleanOptions,
      correctAnswer: item.correctAnswer.trim(),
      explanation: String(item.explanation || ''),
    };
  });
}

export async function generateQuestions(input) {
  if (!process.env.GEMINI_API_KEY) {
    throw new Error('AI generation is not configured.');
  }

  const { topic, count, difficulty } = validateInput(input);

  const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);

  const model = genAI.getGenerativeModel({
    model: process.env.GEMINI_MODEL || 'gemini-1.5-flash',
    generationConfig: {
      responseMimeType: 'application/json',
      temperature: 0.7,
    },
  });

  const prompt = `
    Create ${count} ${difficulty} multiple-choice quiz questions
    about the following topic: ${JSON.stringify(topic)}.

    Return only a valid JSON array.

    Every question must contain:
    - question: a string
    - options: exactly four distinct strings
    - correctAnswer: exactly one option string
    - explanation: a short string

    Make the questions clear and factually accurate.
    The correctAnswer must exactly match one of the four options.
  `;

  let responseText;

  try {
    const result = await model.generateContent(prompt);
    responseText = result.response.text();
  } catch (error) {
    throw new Error('Failed to generate quiz questions. Please try again.', {
      cause: error,
    });
  }

  let questions;

  try {
    questions = JSON.parse(responseText);
  } catch {
    throw new Error('AI returned an invalid JSON response.');
  }

return validateQuestions(questions, count);
}
