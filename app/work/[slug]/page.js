import Link from "next/link";
import { notFound } from "next/navigation";
import Nav from "../../../components/Nav";
import Footer from "../../../components/Footer";
import Thumb from "../../../components/Thumb";
import { Sparkle, Squiggle } from "../../../components/Doodles";
import { projects, site } from "../../../data/content";
import { caseStudies, sectionGuide } from "../../../data/caseStudies";

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.id }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const p = projects.find((x) => x.id === slug);
  if (!p) return {};
  return {
    title: `${p.title} case study — ${site.name}`,
    description: p.desc,
  };
}

const hasContent = (s) => s && (s.done?.length || s.concept?.length || s.images?.length);

function Content({ data }) {
  return (
    <>
      {data.done?.map((t, i) => (
        <p className="cs-p" key={`d${i}`}>{t}</p>
      ))}
      {data.concept?.length > 0 && (
        <div className="concept">
          <p className="concept-badge">
            <Sparkle size={14} /> Proposed idea · not built or tested
          </p>
          {data.concept.map((t, i) => (
            <p className="cs-p" key={`c${i}`}>{t}</p>
          ))}
        </div>
      )}
      {data.images?.length > 0 && (
        <div className="cs-figs">
          {data.images.map((im, i) => (
            <figure key={i}>
              <Thumb src={im.src} alt={im.caption || ""} />
              {im.caption && <figcaption>{im.caption}</figcaption>}
            </figure>
          ))}
        </div>
      )}
    </>
  );
}

export default async function CaseStudy({ params }) {
  const { slug } = await params;
  const idx = projects.findIndex((p) => p.id === slug);
  if (idx === -1) notFound();

  const p = projects[idx];
  const next = projects[(idx + 1) % projects.length];
  const study = caseStudies[p.id];
  const isDev = process.env.NODE_ENV !== "production";

  // Build the 9 sections in order
  const order = ["overview", "problem", "audience", "role", "research", "flows", "decisions", "screens", "lessons"];
  const sections = order.map((key) => {
    let data = study[key];
    let has = hasContent(data);

    if (key === "research" && study.researchConducted === false) {
      has = true;
    }
    if (key === "screens") {
      // the thumbnail from the homepage is always the first screen
      data = {
        ...data,
        images: [{ src: p.image, caption: p.screenName }, ...(data.images || [])],
      };
      has = true;
    }
    return { key, data, has, ...sectionGuide[key] };
  });

  const shown = sections.filter((s) => s.has || isDev);
  const anyConcept = sections.some((s) => s.data?.concept?.length);
  const meta = [
    ["Platform", p.tag.split("·")[0].trim()],
    ["Field", p.tag.split("·")[1]?.trim()],
    ["Tools", p.tools.join(", ")],
    ["My role", study.meta.role],
    ["Team", study.meta.team],
    ["Timeline", study.meta.timeline],
  ].filter(([, v]) => v);

  return (
    <>
      <Nav home="/" />
      <main>
        <header className="cs-head theme-choc">
          <div className="wrapper">
            <Link href="/#work" className="back">← All work</Link>
            <div className="cs-head-grid">
              <div>
                <p className="eyebrow">{p.tag} · Case study</p>
                <h1 className="display cs-title">{p.title}</h1>
                <Squiggle className="squig" />
                <p className="cs-lead">{p.desc}</p>
                <a href={p.figma} target="_blank" rel="noopener noreferrer" className="btn btn-fill">
                  Open the Figma file ↗
                </a>
              </div>

              <dl className="cs-meta">
                {meta.map(([k, v]) => (
                  <div key={k}>
                    <dt>{k}</dt>
                    <dd>{v}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </header>

        <div className="cs-body theme-butter">
          <div className="wrapper">
            {isDev && (
              <p className="draft-banner">
                <strong>Draft mode.</strong> Dashed boxes are sections you have not filled yet. They are hidden on the live site.
                Edit <code>data/caseStudies.js</code>.
              </p>
            )}

            {anyConcept && (
              <p className="legend">
                Anything marked <span className="legend-chip">Proposed idea</span> is a concept or improvement I
                have not built or tested. Everything else is work I completed.
              </p>
            )}

            <div className="cs-layout">
              <aside className="cs-index" aria-label="Sections">
                <p className="hand">on this page</p>
                <ol>
                  {shown.map((s) => (
                    <li key={s.key}>
                      <a href={`#${s.key}`}>{s.title}</a>
                    </li>
                  ))}
                </ol>
              </aside>

              <div className="cs-sections">
                {shown.map((s, i) => (
                  <section key={s.key} id={s.key} className="cs-section">
                    <p className="cs-num">{String(i + 1).padStart(2, "0")}</p>
                    <h2 className="display cs-h2">{s.title}</h2>

                    {s.key === "research" && study.researchConducted === false && (
                      <p className="cs-p">No formal user research was conducted for this project.</p>
                    )}

                    {hasContent(s.data) ? (
                      <Content data={s.data} />
                    ) : (
                      isDev &&
                      !(s.key === "research" && study.researchConducted === false) && (
                        <div className="draft">
                          <p className="hand">still to write</p>
                          <p>{s.ask}</p>
                        </div>
                      )
                    )}
                  </section>
                ))}
              </div>
            </div>
          </div>
        </div>

        <section className="cs-next theme-blue">
          <div className="wrapper cs-next-inner">
            <div>
              <p className="eyebrow">Next project</p>
              <Link href={`/work/${next.id}`} className="display cs-next-title">{next.title} →</Link>
            </div>
            <Link href="/#work" className="link-pill">Back to all work</Link>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
