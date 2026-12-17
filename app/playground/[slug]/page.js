import Link from "next/link";
import { notFound } from "next/navigation";
import Nav from "../../../components/Nav";
import Footer from "../../../components/Footer";
import StudyContent, { hasContent } from "../../../components/StudyContent";
import { Squiggle } from "../../../components/Doodles";
import { site } from "../../../data/content";
import { playgroundProjects, kindLabels, creativeGuide } from "../../../data/playgroundProjects";

export function generateStaticParams() {
  return playgroundProjects.map((p) => ({ slug: p.id }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const p = playgroundProjects.find((x) => x.id === slug);
  if (!p) return {};
  return { title: `${p.title} — Creative Playground — ${site.name}` };
}

export default async function PlaygroundProject({ params }) {
  const { slug } = await params;
  const idx = playgroundProjects.findIndex((p) => p.id === slug);
  if (idx === -1) notFound();

  const p = playgroundProjects[idx];
  const next = playgroundProjects[(idx + 1) % playgroundProjects.length];
  const study = p.study;
  const isDev = process.env.NODE_ENV !== "production";

  const order = ["overview", "brief", "concept", "process", "pieces", "reflection"];
  const sections = order.map((key) => {
    let data = study[key];
    let has = hasContent(data);
    if (key === "pieces" && p.video) {
      // the video is the main piece
      data = { ...data, videos: [{ src: p.video, poster: p.cover, caption: p.title }] };
      has = true;
    } else if (key === "pieces" && p.cover) {
      // the card cover is always the first final piece
      data = { ...data, images: [{ src: p.cover, caption: `${p.title} cover` }, ...(data.images || [])] };
      has = true;
    }
    return { key, data, has, ...creativeGuide[key] };
  });

  const shown = sections.filter((s) => s.has || isDev);
  const anyConcept = sections.some((s) => s.data?.concept?.length);
  const independent = p.kind === "independent";

  const meta = [
    ["Category", p.category],
    ["Type", kindLabels[p.kind]],
    ["Brand", independent ? p.brand : ""],
    ["Tools", p.tools?.join(", ")],
    ["Year", p.year],
  ].filter(([, v]) => v);

  return (
    <>
      <Nav home="/" />
      <main>
        <header className="cs-head theme-choc">
          <div className="wrapper">
            <Link href="/#playground" className="back">← Creative work</Link>
            <div className="cs-head-grid">
              <div>
                <p className="eyebrow">{p.category} · Creative project</p>
                <h1 className="display cs-title">{p.title}</h1>
                <Squiggle className="squig" />
                {independent && (
                  <p className="cs-lead">
                    An independent concept{p.brand ? ` for ${p.brand}` : ""}. It is not affiliated with
                    or endorsed by {p.brand || "the brand"}.
                  </p>
                )}
              </div>

              {meta.length > 0 && (
                <dl className="cs-meta">
                  {meta.map(([k, v]) => (
                    <div key={k}>
                      <dt>{k}</dt>
                      <dd>{v}</dd>
                    </div>
                  ))}
                </dl>
              )}
            </div>
          </div>
        </header>

        <div className="cs-body theme-butter">
          <div className="wrapper">
            {isDev && (
              <p className="draft-banner">
                <strong>Draft mode.</strong> Dashed boxes are sections you have not filled yet. They are hidden on the live site.
                Edit <code>data/playgroundProjects.js</code>.
              </p>
            )}

            {anyConcept && (
              <p className="legend">
                Anything marked <span className="legend-chip">Proposed idea</span> is a concept I have not
                made or tested. Everything else is work I completed.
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

                    {hasContent(s.data) ? (
                      <StudyContent data={s.data} />
                    ) : (
                      isDev && (
                        <div className="draft">
                          <p className="hand">still to write</p>
                          <p>{s.ask}</p>
                        </div>
                      )
                    )}

                    {s.key === "pieces" && study.credits && (
                      <p className="credits">{study.credits}</p>
                    )}
                  </section>
                ))}
              </div>
            </div>
          </div>
        </div>

        {playgroundProjects.length > 1 && (
        <section className="cs-next theme-blue">
          <div className="wrapper cs-next-inner">
            <div>
              <p className="eyebrow">Next project</p>
              <Link href={`/playground/${next.id}`} className="display cs-next-title">{next.title} →</Link>
            </div>
            <Link href="/#playground" className="link-pill">Back to the Playground</Link>
          </div>
        </section>
        )}
      </main>
      <Footer />
    </>
  );
}
