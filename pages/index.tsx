import React from 'react';
import { data } from '../data/index';
import SREPyramid from '../components/SREPyramid';
export default function Home() {
  return (
    <main className="container">
      <header className="header">
        <div>
          <h1 style={{ color: '#6ec1ff' }}>{data.name}</h1>
          <p>{data.role} — {data.location}</p>
        </div>
        <div>
          <a href={data.github} target="_blank" rel="noreferrer">GitHub</a>
        </div>
      </header>

      <section className="card">
        <h2>Summary</h2>
        <p>{data.summary}</p>
      </section>

      <section className="card">
        <h2>Highlights</h2>
        <ul>
          {data.highlights.map(h => <li key={h}>{h}</li>)}
        </ul>
      </section>

      <section className="card">
        <h2>Projects</h2>
        <ul>
          {data.projects.map(p => <li key={p.repo}><a href={p.repo} target="_blank" rel="noreferrer">{p.name}</a></li>)}
        </ul>
      </section>

      <section className="card">
        <h2>🧭 Papel do SRE no Time</h2>
        <p>O SRE atua como elo entre desenvolvimento, operações e produto — garantindo disponibilidade, performance e eficiência de custos por meio de SLOs, automação e observabilidade.</p>
        <a href="/papel-do-sre-no-time.md" target="_blank" rel="noreferrer">Ler documento completo →</a>
        <SREPyramid />
      </section>

      <section className="card">
        <h2>📄 Currículo</h2>
        <a href="/Curriculum_JoaoRenatoAlves.PDF" target="_blank" rel="noreferrer">Abrir Currículo (PDF)</a>
      </section>

      <footer style={{ marginTop: '2rem', color:'#94a3b8' }}>
        © {new Date().getFullYear()} {data.name}
      </footer>
    </main>
  );
}
