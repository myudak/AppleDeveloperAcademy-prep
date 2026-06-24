import { useCallback, useEffect, useMemo, useState } from 'react'
import type { CSSProperties } from 'react'
import {
  ArrowLeft,
  BarChart3,
  BatteryCharging,
  Brain,
  Camera,
  Check,
  CheckCircle2,
  ChevronRight,
  ClipboardCheck,
  Code2,
  Laptop,
  Mail,
  Mic,
  Play,
  RefreshCcw,
  RotateCcw,
  ShieldCheck,
  Target,
  Timer,
  Trophy,
  Wifi,
  XCircle,
} from 'lucide-react'
import type { LucideIcon } from 'lucide-react'
import { questions } from './data/questions'
import type { Question, QuizMode } from './data/questions'
import './App.css'

type AppMode = QuizMode | 'mixed'
type Screen = 'dashboard' | 'quiz' | 'results'
type ChecklistId =
  | 'email'
  | 'internet'
  | 'device'
  | 'camera'
  | 'charger'
  | 'room'

type SessionResult = {
  id: string
  mode: AppMode
  dateISO: string
  score: number
  total: number
  durationSeconds: number
  wrongQuestionIds: string[]
  selectedAnswers: Record<string, number | null>
  topicMisses: Record<string, number>
}

type ProgressState = {
  completedSessions: SessionResult[]
  checklist: Record<ChecklistId, boolean>
}

type ActiveSession = {
  id: string
  mode: AppMode
  questions: Question[]
  answers: Array<number | null>
  startedAt: number
  timeLimitSeconds?: number
}

type ModeMeta = {
  id: AppMode
  label: string
  shortLabel: string
  detail: string
  icon: LucideIcon
  className: string
}

const storageKey = 'apple-academy-prep-progress-v1'

const initialChecklist: Record<ChecklistId, boolean> = {
  email: false,
  internet: false,
  device: false,
  camera: false,
  charger: false,
  room: false,
}

const modeMeta: ModeMeta[] = [
  {
    id: 'logic',
    label: 'Logic Drill',
    shortLabel: 'Logic',
    detail: 'Pola, silogisme, if-then, urutan, himpunan',
    icon: Brain,
    className: 'mode-logic',
  },
  {
    id: 'swift',
    label: 'Swift Code Trace',
    shortLabel: 'Swift',
    detail: 'Loop, array, operator, function, boolean',
    icon: Code2,
    className: 'mode-swift',
  },
  {
    id: 'oop',
    label: 'OOP Basics',
    shortLabel: 'OOP',
    detail: 'Class, object, inheritance, polymorphism',
    icon: ClipboardCheck,
    className: 'mode-oop',
  },
  {
    id: 'mixed',
    label: 'Mixed Mock',
    shortLabel: 'Mock',
    detail: 'Simulasi cepat gabungan logic, Swift, OOP',
    icon: Target,
    className: 'mode-mixed',
  },
]

const sevenDayPlan: Array<{
  day: number
  title: string
  target: string
  mode: AppMode
}> = [
  {
    day: 1,
    title: 'Logic speedrun',
    target: 'Pola angka, huruf, silogisme, ranking',
    mode: 'logic',
  },
  {
    day: 2,
    title: 'Swift code tracing',
    target: 'Loop, array index, operator, boolean',
    mode: 'swift',
  },
  {
    day: 3,
    title: 'OOP compact',
    target: 'Class, object, inheritance, overriding',
    mode: 'oop',
  },
  {
    day: 4,
    title: 'Mixed mock 1',
    target: 'Gabungan soal dengan timer',
    mode: 'mixed',
  },
  {
    day: 5,
    title: 'Weakness repair',
    target: 'Ulangi topik yang paling sering salah',
    mode: 'mixed',
  },
  {
    day: 6,
    title: 'Mixed mock 2',
    target: 'Lebih ketat waktu, fokus stabil',
    mode: 'mixed',
  },
  {
    day: 7,
    title: 'Light review',
    target: 'Checklist test day dan review salah',
    mode: 'mixed',
  },
]

const checklistItems: Array<{
  id: ChecklistId
  label: string
  icon: LucideIcon
}> = [
  { id: 'email', label: 'Email undangan dicek rutin', icon: Mail },
  { id: 'internet', label: 'Internet stabil', icon: Wifi },
  { id: 'device', label: 'Laptop atau PC siap', icon: Laptop },
  { id: 'camera', label: 'Webcam dan microphone aktif', icon: Camera },
  { id: 'charger', label: 'Charger terpasang', icon: BatteryCharging },
  { id: 'room', label: 'Ruangan tenang', icon: Mic },
]

const sourceLinks = [
  {
    label: 'Materi online test',
    href: 'https://contact.developeracademy.id/helpdesk/KB/View/95362437-what-will-be-tested-in-the-online-test-',
  },
  {
    label: 'Bahasa test',
    href: 'https://contact.developeracademy.id/helpdesk/KB/View/95362430-what-language-is-the-test-in-',
  },
  {
    label: 'Swift di online test',
    href: 'https://contact.developeracademy.id/helpdesk/KB/View/91376777-what-programming-language-is-used-in-the-online-test-',
  },
  {
    label: 'Kriteria seleksi',
    href: 'https://contact.developeracademy.id/helpdesk/KB/View/95362418-what-are-the-selection-criteria-for-the-program-',
  },
]

const questionById = new Map(questions.map((question) => [question.id, question]))

function createId() {
  return globalThis.crypto?.randomUUID?.() ?? `${Date.now()}-${Math.random()}`
}

function getTimestamp() {
  return Date.now()
}

function loadProgress(): ProgressState {
  try {
    const raw = localStorage.getItem(storageKey)
    if (!raw) {
      return { completedSessions: [], checklist: { ...initialChecklist } }
    }

    const parsed = JSON.parse(raw) as Partial<ProgressState>
    return {
      completedSessions: Array.isArray(parsed.completedSessions)
        ? parsed.completedSessions
        : [],
      checklist: {
        ...initialChecklist,
        ...(parsed.checklist ?? {}),
      },
    }
  } catch {
    return { completedSessions: [], checklist: { ...initialChecklist } }
  }
}

function formatTime(totalSeconds: number) {
  const minutes = Math.floor(totalSeconds / 60)
  const seconds = Math.max(0, totalSeconds % 60)
  return `${minutes}:${seconds.toString().padStart(2, '0')}`
}

function localDateKey(date: Date) {
  const year = date.getFullYear()
  const month = `${date.getMonth() + 1}`.padStart(2, '0')
  const day = `${date.getDate()}`.padStart(2, '0')
  return `${year}-${month}-${day}`
}

function dateKeyFromISO(dateISO: string) {
  return localDateKey(new Date(dateISO))
}

function calculateStreak(results: SessionResult[]) {
  const completedDates = new Set(results.map((result) => dateKeyFromISO(result.dateISO)))
  let streak = 0
  const cursor = new Date()

  while (completedDates.has(localDateKey(cursor))) {
    streak += 1
    cursor.setDate(cursor.getDate() - 1)
  }

  return streak
}

function shuffle<T>(items: T[]) {
  return [...items].sort(() => Math.random() - 0.5)
}

function getModeQuestions(mode: AppMode) {
  if (mode === 'mixed') {
    const logic = shuffle(questions.filter((question) => question.mode === 'logic')).slice(0, 6)
    const swift = shuffle(questions.filter((question) => question.mode === 'swift')).slice(0, 6)
    const oop = shuffle(questions.filter((question) => question.mode === 'oop')).slice(0, 6)
    return shuffle([...logic, ...swift, ...oop])
  }

  return shuffle(questions.filter((question) => question.mode === mode)).slice(0, 8)
}

function getModeLabel(mode: AppMode) {
  return modeMeta.find((item) => item.id === mode)?.label ?? 'Latihan'
}

function getQuestionBankCount(mode: AppMode) {
  if (mode === 'mixed') {
    return questions.length
  }

  return questions.filter((question) => question.mode === mode).length
}

function scorePercent(score: number, total: number) {
  if (total === 0) {
    return 0
  }

  return Math.round((score / total) * 100)
}

function getWeakTopics(results: SessionResult[]) {
  const misses = new Map<string, number>()

  for (const result of results) {
    for (const [topic, count] of Object.entries(result.topicMisses)) {
      misses.set(topic, (misses.get(topic) ?? 0) + count)
    }
  }

  return [...misses.entries()]
    .sort((a, b) => b[1] - a[1])
    .slice(0, 4)
    .map(([topic, count]) => ({ topic, count }))
}

function getWrongQuestionSet(results: SessionResult[]) {
  return new Set(results.flatMap((result) => result.wrongQuestionIds))
}

function getChecklistPercent(checklist: Record<ChecklistId, boolean>) {
  const checked = Object.values(checklist).filter(Boolean).length
  return Math.round((checked / checklistItems.length) * 100)
}

function App() {
  const [screen, setScreen] = useState<Screen>('dashboard')
  const [selectedMode, setSelectedMode] = useState<AppMode>('mixed')
  const [progress, setProgress] = useState<ProgressState>(() => loadProgress())
  const [activeSession, setActiveSession] = useState<ActiveSession | null>(null)
  const [currentIndex, setCurrentIndex] = useState(0)
  const [elapsedSeconds, setElapsedSeconds] = useState(0)
  const [lastResult, setLastResult] = useState<SessionResult | null>(null)

  const stats = useMemo(() => {
    const sessions = progress.completedSessions
    const averageScore =
      sessions.length === 0
        ? 0
        : Math.round(
            sessions.reduce(
              (total, session) => total + scorePercent(session.score, session.total),
              0,
            ) / sessions.length,
          )
    const averageTime =
      sessions.length === 0
        ? 0
        : Math.round(
            sessions.reduce((total, session) => total + session.durationSeconds, 0) /
              sessions.length,
          )
    const weakTopics = getWeakTopics(sessions)
    const wrongQuestions = getWrongQuestionSet(sessions)
    const nextDayIndex = Math.min(sessions.length, sevenDayPlan.length - 1)

    return {
      sessions,
      averageScore,
      averageTime,
      weakTopics,
      wrongQuestions,
      streak: calculateStreak(sessions),
      currentPlan: sevenDayPlan[nextDayIndex],
      checklistPercent: getChecklistPercent(progress.checklist),
    }
  }, [progress])

  const currentQuestion = activeSession?.questions[currentIndex]
  const remainingSeconds =
    activeSession?.timeLimitSeconds === undefined
      ? undefined
      : Math.max(activeSession.timeLimitSeconds - elapsedSeconds, 0)

  useEffect(() => {
    localStorage.setItem(storageKey, JSON.stringify(progress))
  }, [progress])

  const finishSession = useCallback(() => {
    if (!activeSession) {
      return
    }

    let score = 0
    const wrongQuestionIds: string[] = []
    const selectedAnswers: Record<string, number | null> = {}
    const topicMisses: Record<string, number> = {}

    activeSession.questions.forEach((question, index) => {
      const selectedAnswer = activeSession.answers[index]
      selectedAnswers[question.id] = selectedAnswer
      if (selectedAnswer === question.answerIndex) {
        score += 1
        return
      }

      wrongQuestionIds.push(question.id)
      topicMisses[question.topic] = (topicMisses[question.topic] ?? 0) + 1
    })

    const durationSeconds = Math.max(
      1,
      Math.min(
        Math.floor((Date.now() - activeSession.startedAt) / 1000),
        activeSession.timeLimitSeconds ?? Number.POSITIVE_INFINITY,
      ),
    )

    const result: SessionResult = {
      id: createId(),
      mode: activeSession.mode,
      dateISO: new Date().toISOString(),
      score,
      total: activeSession.questions.length,
      durationSeconds,
      wrongQuestionIds,
      selectedAnswers,
      topicMisses,
    }

    setProgress((current) => ({
      ...current,
      completedSessions: [result, ...current.completedSessions].slice(0, 60),
    }))
    setLastResult(result)
    setActiveSession(null)
    setCurrentIndex(0)
    setElapsedSeconds(durationSeconds)
    setScreen('results')
  }, [activeSession])

  useEffect(() => {
    if (!activeSession || screen !== 'quiz') {
      return undefined
    }

    let finished = false
    const tick = () => {
      if (finished) {
        return
      }

      const nextElapsed = Math.floor((Date.now() - activeSession.startedAt) / 1000)
      setElapsedSeconds(nextElapsed)

      if (
        activeSession.timeLimitSeconds !== undefined &&
        nextElapsed >= activeSession.timeLimitSeconds
      ) {
        finished = true
        finishSession()
      }
    }

    tick()
    const interval = window.setInterval(tick, 500)
    return () => window.clearInterval(interval)
  }, [activeSession, finishSession, screen])

  function startSession(mode: AppMode, customQuestions?: Question[]) {
    const sessionQuestions = customQuestions ?? getModeQuestions(mode)
    const timeLimitSeconds = mode === 'mixed' ? 12 * 60 : undefined

    setSelectedMode(mode)
    setActiveSession({
      id: createId(),
      mode,
      questions: sessionQuestions,
      answers: Array.from({ length: sessionQuestions.length }, () => null),
      startedAt: getTimestamp(),
      timeLimitSeconds,
    })
    setCurrentIndex(0)
    setElapsedSeconds(0)
    setLastResult(null)
    setScreen('quiz')
  }

  function startWrongReview() {
    const wrongQuestions = [...stats.wrongQuestions]
      .map((id) => questionById.get(id))
      .filter((question): question is Question => Boolean(question))

    if (wrongQuestions.length === 0) {
      startSession(stats.currentPlan.mode)
      return
    }

    startSession('mixed', shuffle(wrongQuestions).slice(0, 12))
  }

  function chooseAnswer(answerIndex: number) {
    if (!activeSession) {
      return
    }

    setActiveSession((current) => {
      if (!current) {
        return current
      }

      const answers = [...current.answers]
      answers[currentIndex] = answerIndex
      return { ...current, answers }
    })
  }

  function toggleChecklist(id: ChecklistId) {
    setProgress((current) => ({
      ...current,
      checklist: {
        ...current.checklist,
        [id]: !current.checklist[id],
      },
    }))
  }

  function resetProgress() {
    setProgress({ completedSessions: [], checklist: { ...initialChecklist } })
    setLastResult(null)
    setScreen('dashboard')
  }

  function renderDashboard() {
    return (
      <main className="app-shell">
        <header className="topbar">
          <div>
            <p className="eyebrow">Apple Academy Online Test Prep</p>
            <h1>Academy Test Lab</h1>
          </div>
          <div className="topbar-actions">
            <span className="status-pill">7-day sprint</span>
            <span className="status-pill">Bahasa-first</span>
            <span className="status-pill">{questions.length} soal bank</span>
            <button className="icon-button" type="button" onClick={resetProgress} aria-label="Reset progress">
              <RotateCcw size={18} />
            </button>
          </div>
        </header>

        <section className="dashboard-grid">
          <div className="primary-stack">
            <section className="panel today-panel">
              <div className="panel-copy">
                <p className="eyebrow">Hari {stats.currentPlan.day}</p>
                <h2>{stats.currentPlan.title}</h2>
                <p>{stats.currentPlan.target}</p>
              </div>
              <div className="today-actions">
                <button
                  className="primary-button"
                  type="button"
                  onClick={() => startSession(stats.currentPlan.mode)}
                >
                  <Play size={18} />
                  Mulai drill
                </button>
                <button className="ghost-button" type="button" onClick={startWrongReview}>
                  <RefreshCcw size={17} />
                  Review salah
                </button>
              </div>
            </section>

            <section className="stats-grid" aria-label="Ringkasan progress">
              <article className="stat-tile">
                <Trophy size={20} />
                <span>{stats.sessions.length}</span>
                <p>Sesi selesai</p>
              </article>
              <article className="stat-tile">
                <BarChart3 size={20} />
                <span>{stats.averageScore}%</span>
                <p>Rata-rata skor</p>
              </article>
              <article className="stat-tile">
                <Timer size={20} />
                <span>{stats.averageTime ? formatTime(stats.averageTime) : '0:00'}</span>
                <p>Rata-rata waktu</p>
              </article>
              <article className="stat-tile">
                <ShieldCheck size={20} />
                <span>{stats.streak}</span>
                <p>Streak hari</p>
              </article>
            </section>

            <section className="panel trainer-panel">
              <div className="section-heading">
                <div>
                  <p className="eyebrow">Mode</p>
                  <h2>Quick start</h2>
                </div>
                <button
                  className="primary-button compact"
                  type="button"
                  onClick={() => startSession(selectedMode)}
                >
                  <Play size={17} />
                  Start
                </button>
              </div>

              <div className="mode-switch" role="tablist" aria-label="Pilih mode latihan">
                {modeMeta.map((mode) => {
                  const Icon = mode.icon
                  return (
                    <button
                      key={mode.id}
                      className={`mode-button ${mode.className} ${
                        selectedMode === mode.id ? 'is-active' : ''
                      }`}
                      type="button"
                      onClick={() => setSelectedMode(mode.id)}
                    >
                      <Icon size={20} />
                      <span>{mode.shortLabel}</span>
                    </button>
                  )
                })}
              </div>

              <div className="mode-detail">
                <p>{modeMeta.find((mode) => mode.id === selectedMode)?.detail}</p>
                <span>
                  {selectedMode === 'mixed' ? '18 soal - 12 menit' : '8 soal - timer naik'}
                  {' - '}
                  bank {getQuestionBankCount(selectedMode)}
                </span>
              </div>
            </section>

            <section className="panel plan-panel">
              <div className="section-heading">
                <div>
                  <p className="eyebrow">Sprint</p>
                  <h2>7-day route</h2>
                </div>
                <span className="mini-meter">{Math.min(stats.sessions.length, 7)}/7</span>
              </div>
              <div className="day-list">
                {sevenDayPlan.map((day) => {
                  const completed = stats.sessions.length >= day.day
                  const active = stats.currentPlan.day === day.day
                  return (
                    <button
                      key={day.day}
                      className={`day-row ${completed ? 'is-done' : ''} ${active ? 'is-current' : ''}`}
                      type="button"
                      onClick={() => startSession(day.mode)}
                    >
                      <span className="day-index">{completed ? <Check size={16} /> : day.day}</span>
                      <span>
                        <strong>{day.title}</strong>
                        <small>{day.target}</small>
                      </span>
                      <ChevronRight size={18} />
                    </button>
                  )
                })}
              </div>
            </section>
          </div>

          <aside className="side-stack">
            <section className="panel readiness-panel">
              <div className="section-heading">
                <div>
                  <p className="eyebrow">Test day</p>
                  <h2>Readiness</h2>
                </div>
                <div
                  className="progress-ring small"
                  style={{ '--score': stats.checklistPercent } as CSSProperties}
                >
                  {stats.checklistPercent}%
                </div>
              </div>
              <div className="checklist">
                {checklistItems.map((item) => {
                  const Icon = item.icon
                  return (
                    <button
                      key={item.id}
                      className={`check-row ${progress.checklist[item.id] ? 'is-checked' : ''}`}
                      type="button"
                      onClick={() => toggleChecklist(item.id)}
                    >
                      <Icon size={18} />
                      <span>{item.label}</span>
                      {progress.checklist[item.id] ? <CheckCircle2 size={18} /> : <span />}
                    </button>
                  )
                })}
              </div>
            </section>

            <section className="panel weak-panel">
              <div className="section-heading">
                <div>
                  <p className="eyebrow">Weak spots</p>
                  <h2>Topik rawan</h2>
                </div>
                <button className="icon-button" type="button" onClick={startWrongReview} aria-label="Review topik rawan">
                  <RefreshCcw size={18} />
                </button>
              </div>
              {stats.weakTopics.length > 0 ? (
                <div className="weak-list">
                  {stats.weakTopics.map((item) => (
                    <div className="weak-row" key={item.topic}>
                      <span>{item.topic}</span>
                      <strong>{item.count} miss</strong>
                    </div>
                  ))}
                </div>
              ) : (
                <p className="empty-note">Mulai satu drill dulu, nanti area rawan muncul di sini.</p>
              )}
            </section>

            <section className="panel source-panel">
              <p className="eyebrow">Basis riset</p>
              <h2>Sumber resmi</h2>
              <div className="source-list">
                {sourceLinks.map((source) => (
                  <a key={source.href} href={source.href} target="_blank" rel="noreferrer">
                    {source.label}
                    <ChevronRight size={16} />
                  </a>
                ))}
              </div>
              <p className="source-note">Question bank ini latihan representatif, bukan soal resmi.</p>
            </section>
          </aside>
        </section>
      </main>
    )
  }

  function renderQuiz() {
    if (!activeSession || !currentQuestion) {
      return null
    }

    const answeredCount = activeSession.answers.filter((answer) => answer !== null).length
    const progressPercent = Math.round(((currentIndex + 1) / activeSession.questions.length) * 100)
    const selectedAnswer = activeSession.answers[currentIndex]

    return (
      <main className="app-shell quiz-shell">
        <header className="quiz-topbar">
          <button className="ghost-button" type="button" onClick={() => setScreen('dashboard')}>
            <ArrowLeft size={17} />
            Dashboard
          </button>
          <div className="quiz-meter">
            <span>{getModeLabel(activeSession.mode)}</span>
            <strong>
              {remainingSeconds === undefined
                ? formatTime(elapsedSeconds)
                : formatTime(remainingSeconds)}
            </strong>
          </div>
        </header>

        <section className="quiz-card">
          <div className="question-meta">
            <span>{currentQuestion.topic}</span>
            <span>{currentQuestion.difficulty}</span>
            <span>
              {currentIndex + 1}/{activeSession.questions.length}
            </span>
          </div>
          <div className="progress-track" aria-hidden="true">
            <span style={{ width: `${progressPercent}%` }} />
          </div>
          <pre className="question-prompt">{currentQuestion.prompt}</pre>
          <div className="choice-list">
            {currentQuestion.choices.map((choice, index) => (
              <button
                key={choice}
                className={`choice-button ${selectedAnswer === index ? 'is-selected' : ''}`}
                type="button"
                onClick={() => chooseAnswer(index)}
              >
                <span>{String.fromCharCode(65 + index)}</span>
                <strong>{choice}</strong>
              </button>
            ))}
          </div>
        </section>

        <footer className="quiz-footer">
          <span>
            {answeredCount}/{activeSession.questions.length} terjawab
          </span>
          <div className="quiz-nav">
            <button
              className="ghost-button"
              type="button"
              onClick={() => setCurrentIndex((value) => Math.max(value - 1, 0))}
              disabled={currentIndex === 0}
            >
              Sebelumnya
            </button>
            {currentIndex < activeSession.questions.length - 1 ? (
              <button
                className="primary-button"
                type="button"
                onClick={() =>
                  setCurrentIndex((value) =>
                    Math.min(value + 1, activeSession.questions.length - 1),
                  )
                }
              >
                Lanjut
                <ChevronRight size={17} />
              </button>
            ) : (
              <button className="primary-button" type="button" onClick={finishSession}>
                Selesai
                <CheckCircle2 size={17} />
              </button>
            )}
          </div>
        </footer>
      </main>
    )
  }

  function renderResults() {
    if (!lastResult) {
      return renderDashboard()
    }

    const percent = scorePercent(lastResult.score, lastResult.total)
    const wrongQuestions = lastResult.wrongQuestionIds
      .map((id) => questionById.get(id))
      .filter((question): question is Question => Boolean(question))

    return (
      <main className="app-shell result-shell">
        <header className="result-hero">
          <div
            className="progress-ring"
            style={{ '--score': percent } as CSSProperties}
            aria-label={`Skor ${percent} persen`}
          >
            {percent}%
          </div>
          <div>
            <p className="eyebrow">{getModeLabel(lastResult.mode)}</p>
            <h1>
              {lastResult.score}/{lastResult.total} benar
            </h1>
            <p>
              Waktu {formatTime(lastResult.durationSeconds)}.{' '}
              {wrongQuestions.length === 0
                ? 'Clean run.'
                : `${wrongQuestions.length} soal perlu direview.`}
            </p>
          </div>
          <div className="result-actions">
            <button className="primary-button" type="button" onClick={startWrongReview}>
              <RefreshCcw size={17} />
              Ulangi salah
            </button>
            <button className="ghost-button" type="button" onClick={() => startSession('mixed')}>
              <Target size={17} />
              Mixed mock
            </button>
            <button className="ghost-button" type="button" onClick={() => setScreen('dashboard')}>
              Dashboard
            </button>
          </div>
        </header>

        <section className="review-section">
          <div className="section-heading">
            <div>
              <p className="eyebrow">Review</p>
              <h2>Jawaban salah</h2>
            </div>
          </div>

          {wrongQuestions.length > 0 ? (
            <div className="review-list">
              {wrongQuestions.map((question) => {
                const selectedAnswer = lastResult.selectedAnswers[question.id]
                return (
                  <article className="review-card" key={question.id}>
                    <div className="question-meta">
                      <span>{question.topic}</span>
                      <span>{question.difficulty}</span>
                    </div>
                    <pre>{question.prompt}</pre>
                    <div className="answer-line">
                      <XCircle size={18} />
                      <span>
                        Pilihanmu:{' '}
                        <strong>
                          {selectedAnswer === null || selectedAnswer === undefined
                            ? 'Belum dijawab'
                            : question.choices[selectedAnswer]}
                        </strong>
                      </span>
                    </div>
                    <div className="answer-line correct">
                      <CheckCircle2 size={18} />
                      <span>
                        Jawaban benar:{' '}
                        <strong>{question.choices[question.answerIndex]}</strong>
                      </span>
                    </div>
                    <p>{question.explanation}</p>
                    <span className="review-chip">Review ulang</span>
                  </article>
                )
              })}
            </div>
          ) : (
            <div className="perfect-state">
              <CheckCircle2 size={36} />
              <h2>Semua benar</h2>
              <p>Pertahankan ritme, lalu coba mixed mock dengan waktu penuh.</p>
            </div>
          )}
        </section>
      </main>
    )
  }

  if (screen === 'quiz') {
    return renderQuiz()
  }

  if (screen === 'results') {
    return renderResults()
  }

  return renderDashboard()
}

export default App
