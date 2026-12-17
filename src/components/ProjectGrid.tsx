"use client";

import { ArrowUpRight, Github, Link2 } from "lucide-react";
import { useState } from "react";
import { projects } from "@/data/portfolio";

const filters = ["All", "AI/ML", "Full-Stack"] as const;

function ProjectPreview({ id, title }: { id: string; title: string }) {
  if (id === "01") {
    return (
      <div className="project-preview preview-aegis" aria-label={`${title} interface preview`}>
        <div className="preview-window">
          <div className="preview-bar">
            <i />
            <i />
            <i />
            <span>AEGISMIND / WELLNESS_OS</span>
          </div>
          <div className="chat-line user">Feeling overwhelmed before exams.</div>
          <div className="chat-line ai">
            <b>DPI: 72 · Crisis guard active</b>
            <span>Let&apos;s log a reflection or connect with a counselor.</span>
          </div>
          <div className="aegis-pills">
            <span>AI Companion</span>
            <span>Assessments</span>
            <span>Anonymous Peer</span>
          </div>
        </div>
      </div>
    );
  }
  if (id === "02") {
    return (
      <div className="project-preview preview-ticket" aria-label={`${title} interface preview`}>
        <div className="ticket-side">
          TS
          <br />
          <small>SYNC</small>
        </div>
        <div className="ticket-board">
          <div className="preview-bar">
            <span>OPEN TICKETS</span>
            <b>LIVE</b>
          </div>
          {["Hostel maintenance", "Network access", "Faculty review"].map((ticket, index) => (
            <div className="ticket-row" key={ticket}>
              <i className={`priority p${index}`} />
              <span>{ticket}</span>
              <b>↗</b>
            </div>
          ))}
        </div>
      </div>
    );
  }
  if (id === "03") {
    return (
      <div className="project-preview preview-detective" aria-label={`${title} interface preview`}>
        <div className="detective-top">
          <span>DATADETECTIVE / ML_LAB</span>
          <b>OPTUNA · XGBOOST</b>
        </div>
        <div className="detective-stages">
          <span>Explorer</span>
          <span>Doctor</span>
          <span>PCA</span>
          <span className="active">Model Lab</span>
        </div>
        <div className="detective-metrics">
          <div className="metric-row">
            <span>XGBoost Regressor</span>
            <div className="metric-bar">
              <i style={{ width: "92%" }} />
            </div>
            <b>0.94 R²</b>
          </div>
          <div className="metric-row">
            <span>Random Forest</span>
            <div className="metric-bar">
              <i style={{ width: "86%" }} />
            </div>
            <b>0.89 R²</b>
          </div>
        </div>
      </div>
    );
  }
  return (
    <div className="project-preview preview-market" aria-label={`${title} interface preview`}>
      <div className="market-top">
        <span>MARKET SIGNAL / RESEARCH</span>
        <b>LIVE DATA</b>
      </div>
      <div className="market-chart">
        <i />
        <i />
        <i />
        <i />
        <i />
        <i />
        <svg viewBox="0 0 300 100" preserveAspectRatio="none" aria-hidden="true">
          <polyline points="0,76 24,60 50,68 78,37 108,50 137,27 164,49 196,32 222,38 250,15 280,28 300,9" />
        </svg>
      </div>
      <div className="market-foot">
        <span>FORECAST</span>
        <span>SENTIMENT</span>
        <span>HISTORY</span>
      </div>
    </div>
  );
}

export function ProjectGrid() {
  const [filter, setFilter] = useState<(typeof filters)[number]>("All");
  const visible = filter === "All" ? projects : projects.filter((p) => p.category === filter);

  const countFor = (item: (typeof filters)[number]) =>
    item === "All" ? projects.length : projects.filter((p) => p.category === item).length;

  return (
    <>
      <div className="filter-row" role="tablist" aria-label="Filter projects by category">
        {filters.map((item) => (
          <button
            key={item}
            role="tab"
            aria-selected={filter === item}
            className={filter === item ? "active" : ""}
            onClick={() => setFilter(item)}
          >
            {item} <small>({countFor(item)})</small>
          </button>
        ))}
      </div>
      <div className="project-grid">
        {visible.map((p) => (
          <article className={`project-card ${p.accent}`} key={p.id}>
            <ProjectPreview id={p.id} title={p.title} />
            <div className="project-content">
              <div className="project-meta">
                <span>
                  {p.id} · {p.category}
                </span>
                <span className={p.live ? "status-live" : "status-local"}>{p.status}</span>
              </div>
              <h3>
                {p.title} <em>{p.subtitle}</em>
              </h3>
              <p>{p.description}</p>
              <ul>
                {p.features.map((f) => (
                  <li key={f}>{f}</li>
                ))}
              </ul>
              <div className="project-bottom">
                <div className="project-stack">
                  {p.stack.map((s) => (
                    <span className="tag" key={s}>
                      {s}
                    </span>
                  ))}
                </div>
                <div className="project-links">
                  {p.repository ? (
                    <a
                      aria-label={`${p.title} GitHub repository`}
                      href={p.repository}
                      target="_blank"
                      rel="noreferrer"
                    >
                      <Github size={14} /> Source
                    </a>
                  ) : (
                    <span title="Repository link has not been added">
                      <Github size={14} /> Pending
                    </span>
                  )}
                  {p.live ? (
                    <a
                      aria-label={`${p.title} live project`}
                      href={p.live}
                      target="_blank"
                      rel="noreferrer"
                    >
                      <ArrowUpRight size={15} /> Demo
                    </a>
                  ) : (
                    <span title="Developed locally — deployment pending">
                      <Link2 size={14} /> Not deployed
                    </span>
                  )}
                </div>
              </div>
            </div>
          </article>
        ))}
      </div>
    </>
  );
}
