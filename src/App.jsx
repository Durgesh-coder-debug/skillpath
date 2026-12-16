import { useMemo, useState } from "react";
import { questions, careers } from "./data.js";

function scoreAnswers(answers) {
  const totals = {};
  answers.forEach((optIdx, qIdx) => {
    const tags = questions[qIdx].options[optIdx].tags;
    Object.entries(tags).forEach(([k, v]) => {
      totals[k] = (totals[k] || 0) + v;
    });
  });
  return Object.entries(totals)
    .sort((a, b) => b[1] - a[1])
    .map(([key, score]) => ({ key, score }));
}

function Hero({ onStart }) {
  return (
    <section className="hero">
      <p className="eyebrow">Smart India Hackathon | Education and Skilling</p>
      <h1>Find the career that fits you, and the exact skills to reach it.</h1>
      <p className="lead">
        SkillPath asks five quick questions, matches you with career paths, and
        gives a month-by-month roadmap with free courses from NPTEL, SWAYAM and
        Skill India.
      </p>
      <button className="btn primary" onClick={onStart}>Start the quiz</button>
      <ul className="stats">
        <li><strong>5</strong> questions</li>
        <li><strong>7</strong> career tracks</li>
        <li><strong>Free</strong> learning links</li>
      </ul>
    </section>
  );
}

function Quiz({ onDone }) {
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState([]);
  const q = questions[step];

  const choose = (idx) => {
    const next = [...answers, idx];
    if (step + 1 === questions.length) onDone(next);
    else {
      setAnswers(next);
      setStep(step + 1);
    }
  };

  const back = () => {
    if (step === 0) return;
    setAnswers(answers.slice(0, -1));
    setStep(step - 1);
  };

  return (
    <section className="card quiz">
      <div className="progress" aria-label={`Question ${step + 1} of ${questions.length}`}>
        <div className="bar" style={{ width: `${((step + 1) / questions.length) * 100}%` }} />
      </div>
      <p className="muted">Question {step + 1} of {questions.length}</p>
      <h2>{q.q}</h2>
      <div className="options">
        {q.options.map((o, i) => (
          <button key={i} className="option" onClick={() => choose(i)}>
            {o.label}
          </button>
        ))}
      </div>
      {step > 0 && <button className="btn ghost" onClick={back}>Back</button>}
    </section>
  );
}

function Career({ keyName, rank, score, maxScore }) {
  const c = careers[keyName];
  const pct = Math.round((score / maxScore) * 100);
  return (
    <article className="card career">
      <header>
        <span className="rank">#{rank}</span>
        <div>
          <h3>{c.title}</h3>
          <p className="muted">Match strength {pct}% | {c.salary}</p>
        </div>
      </header>
      <p>{c.blurb}</p>

      <h4>Roadmap</h4>
      <ol className="roadmap">
        {c.roadmap.map((r) => (
          <li key={r.stage}>
            <strong>{r.stage}</strong>
            <ul>{r.skills.map((s) => <li key={s}>{s}</li>)}</ul>
          </li>
        ))}
      </ol>

      <h4>Free and low-cost courses</h4>
      <ul className="courses">
        {c.courses.map((co) => (
          <li key={co.name}>
            <a href={co.url} target="_blank" rel="noreferrer">{co.name}</a>
            <span className="muted"> | {co.by}</span>
          </li>
        ))}
      </ul>
    </article>
  );
}

function Results({ answers, onRestart }) {
  const ranked = useMemo(() => scoreAnswers(answers), [answers]);
  const top = ranked.slice(0, 3);
  const maxScore = top[0].score;

  return (
    <section>
      <div className="results-head">
        <h2>Your top {top.length} career matches</h2>
        <button className="btn ghost" onClick={onRestart}>Retake quiz</button>
      </div>
      {top.map((r, i) => (
        <Career key={r.key} keyName={r.key} rank={i + 1} score={r.score} maxScore={maxScore} />
      ))}
    </section>
  );
}

export default function App() {
  const [view, setView] = useState("home");
  const [answers, setAnswers] = useState([]);

  return (
    <div className="app">
      <nav className="nav">
        <span className="logo" onClick={() => setView("home")}>SkillPath</span>
        <span className="muted">Career and skilling guide</span>
      </nav>
      <main>
        {view === "home" && <Hero onStart={() => setView("quiz")} />}
        {view === "quiz" && (
          <Quiz onDone={(a) => { setAnswers(a); setView("results"); }} />
        )}
        {view === "results" && (
          <Results answers={answers} onRestart={() => setView("quiz")} />
        )}
      </main>
      <footer className="footer">
        Built for Smart India Hackathon. Course links point to official platforms; check each site for current availability.
      </footer>
    </div>
  );
}
