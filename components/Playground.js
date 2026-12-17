import Link from "next/link";
import Thumb from "./Thumb";
import Motif from "./Motif";
import { Sparkle } from "./Doodles";
import { playgroundProjects } from "../data/playgroundProjects";

export default function Playground() {
  return (
    <section className="playground theme-butter" id="playground">
      <Sparkle size={30} className="hero-star s1" />
      <Sparkle size={18} className="hero-star s2" />
      <div className="wrapper">
        <p className="eyebrow">02 · Beyond the screen</p>
        <h2 className="display pg-title">
          Creative <em>work.</em>
        </h2>
        <p className="pg-intro">
          Not everything I make lives inside an interface. This is where I play with posters, motion and
          visual ideas.
        </p>

        <ul className="pj-grid">
          {playgroundProjects.map((p) => (
            <li key={p.id}>
              <Link href={`/playground/${p.id}`} className={`pj-card pj-tone-${p.tone}`}>
                <span className="pj-cover">
                  {p.cover ? (
                    <Thumb src={p.cover} alt={`${p.title} cover`} />
                  ) : (
                    <span className="pj-empty">
                      <span className="pj-motif"><Motif name={p.motif} /></span>
                      <span className="pg-soon">coming soon</span>
                    </span>
                  )}
                </span>
                <span className="pj-meta">
                  <span>
                    <span className="pj-name display">{p.title}</span>
                    <span className="pj-cat">{p.category}</span>
                  </span>
                  <span className="pj-arrow" aria-hidden="true">↗</span>
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
