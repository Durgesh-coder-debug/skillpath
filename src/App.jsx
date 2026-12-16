import { useMemo, useState } from "react";
import {
  questions, careers, careerExtras, steps, schemes, faqs, impact,
} from "./data.js";

function scoreAnswers(answers) {
  const totals = {};
  answers.forEach((optIdx, qIdx) => {
    const tags = questions[qIdx].options[optIdx].tags;
    Object.entries(tags).forEach(([k, v]) => {
      totals[k] = (totals[k] || 0) + v;
    });
  });
  return Object.entries(totals)
    .filter(([k]) => careers[k])
    .sort((a, b) => b[1] - a[1])
    .map(([key, score]) => ({ key, score }));
}

/* ---------- Home page sections ---------- */

function Hero({ onStart, onExplore }) {
  return (
    <section className="hero">
      <p className="eyebrow">Smart India Hackathon | Education and Skilling</p>
      <h1>Find the career that fits you, and the exact skills to reach it.</h1>
      <p className="lead">
        SkillPath asks five quick questions, matches you with career paths, and
        gives a month-by-month roadmap with free courses from NPTEL, SWAYAM and
        Skill India.
      </p>
      <div className="cta-row">
        <button className="btn primary" onClick={onStart}>Start the quiz</button>
        <button className="btn ghost" onClick={onExplore}>Browse all careers</button>
      </div>
      <ul className="stats">
        {impact.map((i) => (
          <li key={i.label}><strong>{i.value}</strong> {i.label}</li>
        ))}
      </ul>
    </section>
  );
}

function HowItWorks() {
  return (
    <section className="block">
      <h2>How it works</h2>
      <ol className="steps">
        {steps.map((s, i) => (
          <li key={s.title} className="card step">
            <span className="step-num">{i + 1}</span>
            <h3>{s.title}</h3>
            <p>{s.text}</p>
          </li>
        ))}
      </ol>
    </section>
  );
}

function Why() {
  return (
    <section className="block why">
      <h2>Why this matters</h2>
      <div className="grid-3">
        <div className="card">
          <h3>Guidance gap</h3>
          <p>Many students in smaller towns and villages have no access to a career counsellor, so they choose a path without knowing the options.</p>
        </div>
        <div className="card">
          <h3>Too many choices</h3>
          <p>Thousands of courses exist online. Learners do not know which skills to learn first, or which courses are worth their time.</p>
        </div>
        <div className="card">
          <h3>Hidden schemes</h3>
          <p>Government programs for training, apprenticeships and jobs exist, but many young people never hear about them.</p>
        </div>
      </div>
    </section>
  );
}

function Schemes() {
  return (
    <section className="block">
      <h2>Government schemes and portals</h2>
      <p className="muted">Official programs that can help you train, get certified and find work.</p>
      <div className="grid-2">
        {schemes.map((s) => (
          <a key={s.name} className="card link-card" href={s.url} target="_blank" rel="noreferrer">
            <h3>{s.name}</h3>
            <p>{s.text}</p>
            <span className="muted">Visit official site</span>
          </a>
        ))}
      </div>
    </section>
  );
}

function Faq() {
  const [open, setOpen] = useState(0);
  return (
    <section className="block">
      <h2>Frequently asked questions</h2>
      {faqs.map((f, i) => (
        <div key={f.q} className="faq">
          <button
            className="faq-q"
            aria-expanded={open === i}
            onClick={() => setOpen(open === i ? -1 : i)}
          >
            <span>{f.q}</span>
            <span aria-hidden="true">{open === i ? "-" : "+"}</span>
          </button>
          {open === i && <p className="faq-a">{f.a}</p>}
        </div>
      ))}
    </section>
  );
}

/* ---------- Quiz ---------- */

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

/* ---------- Career card (used in results and explore) ---------- */

function Career({ keyName, rank, pct }) {
  const c = careers[keyName];
  const x = careerExtras[keyName];
  const [open, setOpen] = useState(rank !== undefined);

  return (
    <article className="card career">
      <header>
        {rank !== undefined && <span className="rank">#{rank}</span>}
        <div>
          <h3>{c.title}</h3>
          <p className="muted">
            {pct !== undefined && <>Match strength {pct}% | </>}
            {c.salary}
          </p>
        </div>
      </header>
      <p>{c.blurb}</p>

      <div className="chips">
        <span className="chip demand">Demand: {x.demand}</span>
        {x.sectors.map((s) => <span key={s} className="chip">{s}</span>)}
      </div>

      <button className="btn ghost small no-print" onClick={() => setOpen(!open)}>
        {open ? "Hide details" : "Show roadmap and courses"}
      </button>

      {open && (
        <>
          <h4>Job roles you can target</h4>
          <ul className="inline-list">
            {x.roles.map((r) => <li key={r}>{r}</li>)}
          </ul>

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
        </>
      )}
    </article>
  );
}

function Results({ answers, onRestart, onExplore }) {
  const ranked = useMemo(() => scoreAnswers(answers), [answers]);
  const top = ranked.slice(0, 3);
  const maxScore = top[0].score;

  return (
    <section>
      <div className="results-head">
        <h2>Your top {top.length} career matches</h2>
        <div className="no-print">
          <button className="btn ghost" onClick={() => window.print()}>Print or save as PDF</button>{" "}
          <button className="btn ghost" onClick={onRestart}>Retake quiz</button>
        </div>
      </div>
      <p className="muted">
        These are suggestions based on your answers. Explore other careers too,
        and speak with a teacher or mentor before deciding.
      </p>
      {top.map((r, i) => (
        <Career key={r.key} keyName={r.key} rank={i + 1} pct={Math.round((r.score / maxScore) * 100)} />
      ))}
      <p className="no-print">
        <button className="btn ghost" onClick={onExplore}>See all career tracks</button>
      </p>
    </section>
  );
}

/* ---------- Explore and About pages ---------- */

function Explore() {
  const [query, setQuery] = useState("");
  const keys = Object.keys(careers).filter((k) => {
    const text = (careers[k].title + " " + careers[k].blurb + " " + careerExtras[k].roles.join(" ")).toLowerCase();
    return text.includes(query.toLowerCase());
  });

  return (
    <section>
      <h2>Explore all career tracks</h2>
      <input
        className="search"
        type="search"
        placeholder="Search careers or job roles (for example: developer, solar, teacher)"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        aria-label="Search careers"
      />
      {keys.length === 0 && <p className="muted">No careers match that search.</p>}
      {keys.map((k) => <Career key={k} keyName={k} />)}
    </section>
  );
}

function About() {
  return (
    <section className="about">
      <h2>About SkillPath</h2>

      <div className="card">
        <h3>The problem</h3>
        <p>
          Learners in tier-2 and tier-3 cities and rural areas often lack
          personalised career guidance. They do not know which skills employers
          need, in what order to learn them, or where to learn them for free.
        </p>
      </div>

      <div className="card">
        <h3>Our solution</h3>
        <p>
          SkillPath is a simple, free web app. A five-question quiz maps a
          learner&apos;s interests to career tracks, then shows a staged skill
          roadmap, job roles, hiring sectors and links to free courses and
          government programs.
        </p>
      </div>

      <div className="card">
        <h3>Who it helps</h3>
        <ul>
          <li>School and college students choosing a direction</li>
          <li>Job seekers who want to upskill or switch careers</li>
          <li>ITI and vocational learners looking for the next step</li>
          <li>Teachers and counsellors who need a quick starting point</li>
        </ul>
      </div>

      <div className="card">
        <h3>Technology</h3>
        <p>React 18, Vite and plain CSS. There is no backend and no data collection, so it loads fast, works on low-cost phones and can be hosted for free.</p>
      </div>

      <div className="card">
        <h3>Future scope</h3>
        <ul>
          <li>Hindi and other regional language support</li>
          <li>Offline mode for low-bandwidth areas</li>
          <li>Resume builder and mock interview practice</li>
          <li>Live job and apprenticeship listings from government portals</li>
        </ul>
      </div>
    </section>
  );
}

/* ---------- App shell ---------- */

export default function App() {
  const [view, setView] = useState("home");
  const [answers, setAnswers] = useState([]);

  const go = (v) => {
    setView(v);
    window.scrollTo({ top: 0 });
  };

  const tabs = [
    ["home", "Home"],
    ["quiz", "Take quiz"],
    ["explore", "Careers"],
    ["about", "About"],
  ];

  return (
    <div className="app">
      <nav className="nav no-print">
        <span className="logo" onClick={() => go("home")}>SkillPath</span>
        <div className="tabs">
          {tabs.map(([k, label]) => (
            <button
              key={k}
              className={"tab" + (view === k ? " active" : "")}
              onClick={() => go(k)}
            >
              {label}
            </button>
          ))}
        </div>
      </nav>

      <main>
        {view === "home" && (
          <>
            <Hero onStart={() => go("quiz")} onExplore={() => go("explore")} />
            <HowItWorks />
            <Why />
            <Schemes />
            <Faq />
          </>
        )}
        {view === "quiz" && (
          <Quiz onDone={(a) => { setAnswers(a); go("results"); }} />
        )}
        {view === "results" && (
          <Results answers={answers} onRestart={() => go("quiz")} onExplore={() => go("explore")} />
        )}
        {view === "explore" && <Explore />}
        {view === "about" && <About />}
      </main>

      <footer className="footer">
        Built for Smart India Hackathon. Course links point to official platforms;
        check each site for current availability. Salary figures are rough estimates.
      </footer>
    </div>
  );
}
