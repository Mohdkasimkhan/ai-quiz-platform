
import React, { useEffect, useState } from 'react';
import {
  Routes,
  Route,
  Link,
  useNavigate,
  useParams,
} from 'react-router-dom';
import axios from 'axios';


import {
  Brain,
  BookOpen,
  LogOut,
  Clock3,
  Trophy,
  ArrowRight,
  Sparkles,
  Target,
  TrendingUp,
  Activity,
  CalendarDays,
  ChartColumn,
  Github,
  Linkedin,
  Instagram,
} from 'lucide-react';


// API configuration
const api = axios.create({
  baseURL:
    import.meta.env.VITE_API_URL ||
    'http://localhost:5001/api',
});

// Attach authentication token to every request
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('quizToken');

  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }

  return config;
});

// Main application
function App() {
  const [user, setUser] = useState(
    JSON.parse(localStorage.getItem('quizUser') || 'null')
  );

  const logout = () => {
    localStorage.removeItem('quizToken');
    localStorage.removeItem('quizUser');
    setUser(null);
  };

  return (
    <div className="app">
      <header>
        <Link to="/" className="brand">
          <span className="brandIcon">
            <Brain />
          </span>
          QuizCraft <b>AI</b>
        </Link>

        <nav>
          {user ? (
            <>
              <Link to="/dashboard">Dashboard</Link>

              <Link to="/history">Quiz History</Link>
              <Link to="/about">About</Link>

              <button className="textBtn" onClick={logout}>
                <LogOut size={16} /> Logout
              </button>
            </>
          ) : (
            <>
              <Link to="/about">About</Link>
              <Link to="/login">Sign in</Link>
            </>
          )}
        </nav>
      </header>

      <Routes>
        <Route path="/" element={<Landing user={user} />} />

        <Route
          path="/login"
          element={<Auth setUser={setUser} />}
        />

        <Route
          path="/dashboard"
          element={
            user ? <Dashboard /> : <Auth setUser={setUser} />
          }
        />

        <Route
          path="/history"
          element={
            user ? <History /> : <Auth setUser={setUser} />
          }
        />

        <Route
          path="/about"
          element={<About />}
        />

        <Route
          path="/quiz/:id"
          element={
            user ? <TakeQuiz /> : <Auth setUser={setUser} />
          }
        />

        <Route
          path="*"
          element={<Landing user={user} />}
        />
      </Routes>

      <footer className="siteFooter">
        <div className="footerInner">
          <div className="footerBrand">
            <Link to="/" className="brand">
              <span className="brandIcon"><Brain /></span>
              QuizCraft <b>AI</b>
            </Link>
            <p>Learn smarter, practise better, and track your progress with AI-powered quizzes.</p>
          </div>

          <div className="footerColumn">
            <h3>Explore</h3>
            <Link to="/">Home</Link>
            <Link to="/about">About</Link>
            {user && <Link to="/dashboard">Dashboard</Link>}
            {user && <Link to="/history">Quiz History</Link>}
          </div>

          <div className="footerColumn">
            <h3>Connect</h3>
            <a href="https://www.linkedin.com/in/mohd-kasim-khan-195b952aa/" target="_blank" rel="noreferrer">
              <Linkedin size={17} /> LinkedIn
            </a>
            <a href="https://github.com/Mohdkasimkhan" target="_blank" rel="noreferrer">
              <Github size={17} /> GitHub
            </a>
            <a href="https://www.instagram.com/qasim_khan_021/" target="_blank" rel="noreferrer">
              <Instagram size={17} /> Instagram
            </a>
          </div>
        </div>
        <div className="footerBottom">
          <span>© {new Date().getFullYear()} QuizCraft AI. All rights reserved.</span>
          <span>Built to make learning more engaging.</span>
        </div>
      </footer>
    </div>
  );
}

// Landing page
function Landing({ user }) {
  return (
    <main className="hero">
      <div className="eyebrow">
        <Sparkles size={15} /> AI-POWERED LEARNING
      </div>

      <h1>
        Turn curiosity into
        <br />
        <span>knowledge.</span>
      </h1>

      <p>
        Create custom quizzes with AI, challenge yourself,
        and track your progress with a clean, focused
        learning experience.
      </p>

      <div className="heroActions">
        <Link
          className="primary"
          to={user ? '/dashboard' : '/login'}
        >
          Start learning <ArrowRight size={18} />
        </Link>

        <a className="secondary" href="#features">
          Explore features
        </a>
      </div>

      <div className="featureGrid" id="features">
        <article>
          <Brain />
          <h3>AI quiz generation</h3>
          <p>Build a question set from any topic in seconds.</p>
        </article>

        <article>
          <Clock3 />
          <h3>Timed practice</h3>
          <p>Answer questions and get instant scoring.</p>
        </article>

        <article>
          <Trophy />
          <h3>Progress insights</h3>
          <p>Review attempts and improve over time.</p>
        </article>
      </div>
    </main>
  );
}

// About page
function About() {
  return (
    <main className="aboutPage">
      <section className="aboutHero">
        <div className="eyebrow"><Sparkles size={15} /> ABOUT QUIZCRAFT AI</div>
        <h1>Make learning <span>smarter.</span></h1>
        <p>QuizCraft AI helps learners turn any topic into an interactive quiz, practise at their own pace, and understand their progress through clear performance insights.</p>
        <div className="heroActions">
          <Link to="/login" className="primary">Start learning <ArrowRight size={18} /></Link>
          <Link to="/" className="secondary">Back to home</Link>
        </div>
      </section>

      <section className="aboutSection">
        <div className="eyebrow">WHAT YOU CAN DO</div>
        <h2>One platform. A better way to practise.</h2>
        <div className="aboutFeatureGrid">
          <article className="aboutFeature"><Brain /><h3>AI quiz generation</h3><p>Create topic-based quizzes with adjustable difficulty and question count.</p></article>
          <article className="aboutFeature"><BookOpen /><h3>Interactive practice</h3><p>Attempt multiple-choice questions and review the correct answers after submission.</p></article>
          <article className="aboutFeature"><TrendingUp /><h3>Progress analytics</h3><p>Track attempts, average scores, best scores, and recent performance.</p></article>
          <article className="aboutFeature"><Clock3 /><h3>Quiz history</h3><p>Revisit your previous attempts and see how your practice is progressing.</p></article>
        </div>
      </section>

      <section className="aboutTech">
        <div>
          <div className="eyebrow">THE TECHNOLOGY</div>
          <h2>Built with modern web technologies</h2>
          <p className="muted">QuizCraft AI brings together a responsive React interface, a Node.js and Express backend, MongoDB data storage, and Gemini-powered question generation.</p>
        </div>
        <div className="techTags">
          {['React', 'Vite', 'Node.js', 'Express', 'MongoDB', 'Gemini AI'].map((tech) => <span key={tech}>{tech}</span>)}
        </div>
      </section>
    </main>
  );
}

// Login and registration
function Auth({ setUser }) {
  const [mode, setMode] = useState('login');

  const [form, setForm] = useState({
    name: '',
    email: '',
    password: '',
  });

  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);

  const nav = useNavigate();

  const change = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  async function submit(e) {
    e.preventDefault();

    setBusy(true);
    setError('');

    try {
      const { data } = await api.post(
        `/auth/${mode}`,
        form
      );

      localStorage.setItem('quizToken', data.token);

      localStorage.setItem(
        'quizUser',
        JSON.stringify(data.user)
      );

      setUser(data.user);
      nav('/dashboard');
    } catch (e) {
      setError(
        e.response?.data?.message ||
        'Could not connect to the server.'
      );
    } finally {
      setBusy(false);
    }
  }

  return (
    <main className="authWrap">
      <form className="panel auth" onSubmit={submit}>
        <div className="eyebrow">WELCOME TO QUIZCRAFT</div>

        <h2>
          {mode === 'login'
            ? 'Sign in'
            : 'Create your account'}
        </h2>

        <p className="muted">
          {mode === 'login'
            ? 'Continue your learning journey.'
            : 'Create an account to save your quiz progress.'}
        </p>

        {mode === 'register' && (
          <input
            name="name"
            placeholder="Full name"
            value={form.name}
            onChange={change}
            minLength="2"
            required
          />
        )}

        <input
          name="email"
          type="email"
          placeholder="Email address"
          value={form.email}
          onChange={change}
          required
        />

        <input
          name="password"
          type="password"
          placeholder="Password (8+ characters)"
          value={form.password}
          onChange={change}
          minLength="8"
          required
        />

        {error && <div className="error">{error}</div>}

        <button className="primary full" disabled={busy}>
          {busy
            ? 'Please wait…'
            : mode === 'login'
              ? 'Sign in'
              : 'Create account'}
        </button>

        <p className="switch">
          {mode === 'login'
            ? 'New here?'
            : 'Already registered?'}

          <button
            type="button"
            onClick={() => {
              setMode(
                mode === 'login' ? 'register' : 'login'
              );
              setError('');
            }}
          >
            {mode === 'login'
              ? 'Create an account'
              : 'Sign in'}
          </button>
        </p>
      </form>
    </main>
  );
}

// Dashboard

function Dashboard() {
  const [quizzes, setQuizzes] = useState([]);
  const [stats, setStats] = useState({
    totalAttempts: 0,
    averageScore: 0,
    bestScore: 0,
  });
  const [attempts, setAttempts] = useState([]);

  const [topic, setTopic] = useState('JavaScript fundamentals');
  const [difficulty, setDifficulty] = useState('Medium');
  const [count, setCount] = useState(8);

  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');

  const nav = useNavigate();

  async function loadDashboard() {
    try {
      setError('');

      const [quizResponse, statsResponse] = await Promise.all([
        api.get('/quizzes'),
        api.get('/quizzes/stats/mine'),
      ]);

      setQuizzes(quizResponse.data.quizzes);

      setStats(statsResponse.data.stats);

      setAttempts(statsResponse.data.attempts || []);
    } catch (err) {
      setError(
        err.response?.data?.message ||
        'Unable to load dashboard data.'
      );
    }
  }

  useEffect(() => {
    loadDashboard();
  }, []);

  async function generate(e) {
    e.preventDefault();

    setBusy(true);
    setError('');

    try {
      const { data } = await api.post('/quizzes/generate', {
        topic,
        difficulty,
        count,
      });

      nav(`/quiz/${data.quiz.id}`);
    } catch (err) {
      setError(
        err.response?.data?.message ||
        'AI generation failed. Check your API key.'
      );
    } finally {
      setBusy(false);
    }
  }

  const average = Math.round(stats.averageScore || 0);
  const best = Math.round(stats.bestScore || 0);

  return (
    <main className="dashboard analyticsDashboard">

      <div className="analyticsHeader">
        <div>
          <div className="eyebrow">LEARNING OVERVIEW</div>
          <h1>Welcome to your dashboard</h1>
          <p className="muted">
            Track your progress and improve your learning performance.
          </p>
        </div>

        <button
          className="primary"
          onClick={() => document.getElementById('ai-generator')?.scrollIntoView({
            behavior: 'smooth'
          })}
        >
          <Sparkles size={17} /> Create new quiz
        </button>
      </div>

      {error && <div className="error">{error}</div>}

      {/* Analytics cards */}
      <section className="analyticsGrid">

        <article className="analyticsCard">
          <div className="analyticsCardTop">
            <span>Total attempts</span>
            <div className="analyticsIcon blue">
              <Target />
            </div>
          </div>

          <h2>{stats.totalAttempts || 0}</h2>
          <p>Completed quiz attempts</p>
        </article>

        <article className="analyticsCard">
          <div className="analyticsCardTop">
            <span>Average score</span>
            <div className="analyticsIcon purple">
              <TrendingUp />
            </div>
          </div>

          <h2>{average}%</h2>
          <p>Across all your attempts</p>
        </article>

        <article className="analyticsCard">
          <div className="analyticsCardTop">
            <span>Best score</span>
            <div className="analyticsIcon orange">
              <Trophy />
            </div>
          </div>

          <h2>{best}%</h2>
          <p>Your highest percentage</p>
        </article>

        <article className="analyticsCard">
          <div className="analyticsCardTop">
            <span>Recent activity</span>
            <div className="analyticsIcon green">
              <Activity />
            </div>
          </div>

          <h2>{attempts.length}</h2>
          <p>Recent attempts loaded</p>
        </article>

      </section>

      {/* Performance chart */}
      <section className="analyticsPanel">
        <div className="analyticsPanelHeader">
          <div>
            <h2>Performance overview</h2>
            <p className="muted">
              Your latest quiz scores
            </p>
          </div>

          <span className="analyticsBadge">
            <ChartColumn size={15} /> Recent performance
          </span>
        </div>

        {attempts.length === 0 ? (
          <div className="empty">
            Complete your first quiz to see your performance.
          </div>
        ) : (
          <div className="performanceChart">
            {attempts.slice(0, 10).reverse().map((attempt, index) => (
              <div className="chartColumn" key={attempt._id}>
                <strong>{attempt.percentage}%</strong>

                <div className="chartBarTrack">
                  <div
                    className="chartBar"
                    style={{
                      height: `${Math.max(attempt.percentage, 3)}%`,
                    }}
                  />
                </div>

                <span>#{index + 1}</span>
              </div>
            ))}
          </div>
        )}
      </section>

      {/* AI Quiz generator */}
      <section
        className="panel generator"
        id="ai-generator"
      >
        <div className="sectionTitle">
          <div className="aiIcon">
            <Sparkles />
          </div>

          <div>
            <h2>Generate with AI</h2>
            <p className="muted">
              Choose a topic and let AI build your quiz.
            </p>
          </div>
        </div>

        <form onSubmit={generate} className="generateForm">

          <label>
            Topic

            <input
              value={topic}
              onChange={(e) => setTopic(e.target.value)}
              minLength="2"
              maxLength="120"
              required
              placeholder="e.g. Database Management Systems"
            />
          </label>

          <div className="formRow">
            <label>
              Difficulty

              <select
                value={difficulty}
                onChange={(e) => setDifficulty(e.target.value)}
              >
                <option>Easy</option>
                <option>Medium</option>
                <option>Hard</option>
              </select>
            </label>

            <label>
              Questions

              <select
                value={count}
                onChange={(e) => setCount(Number(e.target.value))}
              >
                {[5, 8, 10, 12, 15].map((n) => (
                  <option key={n} value={n}>
                    {n}
                  </option>
                ))}
              </select>
            </label>
          </div>

          <button className="primary" disabled={busy}>
            {busy ? 'Generating...' : (
              <>
                <Sparkles size={17} /> Generate quiz
              </>
            )}
          </button>
        </form>
      </section>

      {/* Recent quiz activity */}
      <section className="analyticsPanel">
        <div className="analyticsPanelHeader">
          <div>
            <h2>Recent quiz activity</h2>
            <p className="muted">
              Your latest completed quizzes
            </p>
          </div>

          <Link to="/history" className="analyticsLink">
            View all <ArrowRight size={15} />
          </Link>
        </div>

        {attempts.length === 0 ? (
          <div className="empty">
            No quiz attempts yet.
          </div>
        ) : (
          <div className="recentAttempts">
            {attempts.slice(0, 5).map((attempt) => (
              <article
                className="recentAttempt"
                key={attempt._id}
              >
                <div className="recentAttemptIcon">
                  <BookOpen />
                </div>

                <div className="recentAttemptInfo">
                  <h3>
                    {attempt.quiz?.title || 'Quiz'}
                  </h3>

                  <p>
                    <CalendarDays size={13} />
                    {new Date(attempt.createdAt).toLocaleDateString()}
                  </p>
                </div>

                <div className="recentScore">
                  <strong>{attempt.percentage}%</strong>
                  <span>
                    {attempt.score}/{attempt.total}
                  </span>
                </div>
              </article>
            ))}
          </div>
        )}
      </section>

      {/* Available quizzes */}
      <div className="listHead">
        <h2>Available quizzes</h2>
        <span>{quizzes.length} quizzes</span>
      </div>

      {quizzes.length === 0 ? (
        <div className="empty">
          No quizzes yet. Generate your first AI quiz above.
        </div>
      ) : (
        <div className="quizGrid">
          {quizzes.map((q) => (
            <Link
              className="quizCard"
              to={`/quiz/${q._id}`}
              key={q._id}
            >
              <div className="cardIcon">
                <BookOpen />
              </div>

              <span className="tag">{q.difficulty}</span>

              <h3>{q.title}</h3>

              <p>{q.description || q.category}</p>

              <div className="cardBottom">
                {q.questions?.length || '—'} questions
                <ArrowRight size={16} />
              </div>
            </Link>
          ))}
        </div>
      )}

    </main>
  );
}


// Quiz History with pagination
function History() {
  const [attempts, setAttempts] = useState([]);

  const [pagination, setPagination] = useState({
    currentPage: 1,
    totalPages: 1,
    totalAttempts: 0,
  });

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  async function loadHistory(page = 1) {
    setLoading(true);
    setError('');

    try {
      const { data } = await api.get(
        `/quizzes/history?page=${page}&limit=10`
      );

      setAttempts(data.attempts);
      setPagination(data.pagination);
    } catch (err) {
      setError(
        err.response?.data?.message ||
        'Unable to load quiz history.'
      );
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadHistory(1);
  }, []);

  return (
    <main className="dashboard">
      <div className="dashHead">
        <div>
          <div className="eyebrow">
            YOUR LEARNING JOURNEY
          </div>

          <h1>Quiz History</h1>

          <p className="muted">
            Review your previous quiz attempts and performance.
          </p>
        </div>

        <span className="avatar">
          <BookOpen />
        </span>
      </div>

      <div className="listHead">
        <h2>Previous attempts</h2>

        <span>
          {pagination.totalAttempts} attempts
        </span>
      </div>

      {loading && (
        <div className="empty">
          Loading history...
        </div>
      )}

      {error && (
        <div className="error">{error}</div>
      )}

      {!loading && !error && attempts.length === 0 && (
        <div className="empty">
          No quiz attempts yet. Complete your first quiz!
        </div>
      )}

      {!loading && attempts.length > 0 && (
        <>
          <div className="quizGrid">
            {attempts.map((attempt) => (
              <article
                className="quizCard"
                key={attempt._id}
              >
                <div className="cardIcon">
                  <Trophy />
                </div>

                <span className="tag">
                  {attempt.quiz?.difficulty || 'Quiz'}
                </span>

                <h3>
                  {attempt.quiz?.title || 'Deleted quiz'}
                </h3>

                <p>
                  Category: {attempt.quiz?.category || 'General'}
                </p>

                <div className="cardBottom">
                  <span>
                    Score: {attempt.score}/{attempt.total}
                  </span>

                  <strong>
                    {attempt.percentage}%
                  </strong>
                </div>

                <p className="muted">
                  {new Date(
                    attempt.createdAt
                  ).toLocaleString()}
                </p>

                <p className="muted">
                  Time: {attempt.timeTakenSeconds}s
                </p>
              </article>
            ))}
          </div>

          <div className="heroActions">
            <button
              className="secondary"
              disabled={
                pagination.currentPage <= 1 || loading
              }
              onClick={() =>
                loadHistory(pagination.currentPage - 1)
              }
            >
              Previous
            </button>

            <span>
              Page {pagination.currentPage} of{' '}
              {pagination.totalPages}
            </span>

            <button
              className="primary"
              disabled={
                pagination.currentPage >=
                  pagination.totalPages || loading
              }
              onClick={() =>
                loadHistory(pagination.currentPage + 1)
              }
            >
              Next
            </button>
          </div>
        </>
      )}
    </main>
  );
}

// Take quiz
function TakeQuiz() {
  const { id } = useParams();
  const nav = useNavigate();

  const [quiz, setQuiz] = useState(null);
  const [answers, setAnswers] = useState({});
  const [result, setResult] = useState(null);
  const [error, setError] = useState('');

  const [started] = useState(Date.now());

  useEffect(() => {
    api
      .get(`/quizzes/${id}`)
      .then((r) => setQuiz(r.data.quiz))
      .catch((e) =>
        setError(
          e.response?.data?.message ||
          'Unable to load quiz'
        )
      );
  }, [id]);

  async function submit() {
    try {
      const { data } = await api.post(
        `/quizzes/${id}/submit`,
        {
          answers: quiz.questions.map(
            (_, i) => answers[i] || ''
          ),

          timeTakenSeconds: Math.floor(
            (Date.now() - started) / 1000
          ),
        }
      );

      setResult(data.result);
    } catch (e) {
      setError(
        e.response?.data?.message ||
        'Submission failed'
      );
    }
  }

  if (error) {
    return (
      <main className="authWrap">
        <div className="panel">
          {error}

          <button
            className="primary"
            onClick={() => nav('/dashboard')}
          >
            Back to dashboard
          </button>
        </div>
      </main>
    );
  }

  if (!quiz) {
    return (
      <main className="authWrap">
        Loading quiz…
      </main>
    );
  }

  if (result) {
    return (
      <main className="resultWrap">
        <div className="panel result">
          <div className="trophy">
            <Trophy />
          </div>

          <div className="eyebrow">
            QUIZ COMPLETED
          </div>

          <h1>{result.percentage}%</h1>

          <h2>
            {result.score} out of {result.total} correct
          </h2>

          <p className="muted">
            Your attempt has been saved. Review your
            answers below.
          </p>

          <div className="review">
            {result.review.map((r, i) => (
              <article key={i}>
                <b>
                  {i + 1}. {r.question}
                </b>

                <p className={r.isCorrect ? 'good' : 'bad'}>
                  Your answer: {r.selectedAnswer || 'Not answered'}{' '}
                  {r.isCorrect ? '✓' : '✕'}
                </p>

                <p className="good">
                  Correct answer: {r.correctAnswer}
                </p>

                {r.explanation && (
                  <p className="muted">
                    {r.explanation}
                  </p>
                )}
              </article>
            ))}
          </div>

          <button
            className="primary"
            onClick={() => nav('/history')}
          >
            View quiz history
          </button>

          <button
            className="secondary"
            onClick={() => nav('/dashboard')}
          >
            Back to dashboard
          </button>
        </div>
      </main>
    );
  }

  return (
    <main className="takeWrap">
      <div className="takeHead">
        <div>
          <div className="eyebrow">
            {quiz.category} · {quiz.difficulty}
          </div>

          <h1>{quiz.title}</h1>
        </div>

        <span className="tag">
          {quiz.questions.length} questions
        </span>
      </div>

      {quiz.questions.map((q, i) => (
        <section
          className="panel question"
          key={i}
        >
          <span className="qCount">
            QUESTION {i + 1} / {quiz.questions.length}
          </span>

          <h3>{q.question}</h3>

          <div className="options">
            {q.options.map((o, j) => (
              <label
                className={
                  answers[i] === o
                    ? 'option selected'
                    : 'option'
                }
                key={j}
              >
                <input
                  type="radio"
                  name={`q${i}`}
                  checked={answers[i] === o}
                  onChange={() =>
                    setAnswers({
                      ...answers,
                      [i]: o,
                    })
                  }
                />

                <span>
                  {String.fromCharCode(65 + j)}
                </span>

                {o}
              </label>
            ))}
          </div>
        </section>
      ))}

      <button
        className="primary submitQuiz"
        onClick={submit}
      >
        Submit answers
      </button>
    </main>
  );
}

export default App;
