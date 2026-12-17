"use client";

import { useState } from "react";
import Link from "next/link";
import Thumb from "./Thumb";

const filters = [
  { id: "all", label: "All" },
  { id: "web", label: "Web" },
  { id: "mobile", label: "Mobile" },
];

// A compact row of cards: picture in a browser or phone frame, then name and type
export default function WorkList({ projects }) {
  const [filter, setFilter] = useState("all");
  const shown = projects.filter((p) => filter === "all" || p.kind === filter);

  return (
    <div className="work-cards theme-choc">
      <div className="wrapper">
        <ul className="filter-row" aria-label="Filter projects">
          {filters.map((f) => (
            <li key={f.id}>
              <button
                type="button"
                className={`filter-pill${filter === f.id ? " on" : ""}`}
                aria-pressed={filter === f.id}
                onClick={() => setFilter(f.id)}
              >
                {f.label}
              </button>
            </li>
          ))}
        </ul>

        <ul className="wk-grid">
          {shown.map((p) => (
            <li key={p.id}>
              <Link href={`/work/${p.id}`} className="wk-card" aria-label={`Read the ${p.title} case study`}>
                <span className={`wk-tile ${p.kind === "mobile" ? "wk-butter" : "wk-blue"}`}>
                  {p.kind === "mobile" ? (
                    <span className="wk-phone">
                      <Thumb src={p.image} alt={p.alt} />
                    </span>
                  ) : (
                    <span className="wk-browser">
                      <span className="browser-bar" aria-hidden="true"><i /><i /><i /></span>
                      <span className="wk-browser-body"><Thumb src={p.image} alt={p.alt} /></span>
                    </span>
                  )}
                </span>
                <span className="wk-meta">
                  <span>
                    <span className="pj-name display">{p.title}</span>
                    <span className="pj-cat">{p.tag}</span>
                  </span>
                  <span className="pj-go" aria-hidden="true">↗</span>
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
