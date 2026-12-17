import Nav from "../components/Nav";
import Footer from "../components/Footer";
import Work from "../components/Work";
import Playground from "../components/Playground";
import Thumb from "../components/Thumb";
import ToolIcon from "../components/ToolIcon";
import { Sparkle, Squiggle, Arrow } from "../components/Doodles";
import { site, background, toolGroups, skillChips } from "../data/content";

const allTools = toolGroups.flatMap((g) => g.tools);
const isDev = process.env.NODE_ENV !== "production";

// Round icon links under the "Say hello" button
function Social({ href, icon, label, hint }) {
  if (!href) {
    // while you work on the site, show where a missing link goes. Hidden on the live site.
    return isDev ? (
      <li>
        <span className="social-link social-missing" title={hint}>
          <ToolIcon name={icon} size={22} />
        </span>
      </li>
    ) : null;
  }
  const external = !href.startsWith("mailto:");
  return (
    <li>
      <a
        href={href}
        className="social-link"
        aria-label={label}
        title={label}
        {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      >
        <ToolIcon name={icon} size={22} />
      </a>
    </li>
  );
}

export default function Home() {
  const skills = [...skillChips.design, ...skillChips.development];

  return (
    <>
      <Nav />

      <main id="top">
        {/* Hero */}
        <header className="hero theme-choc">
          <Sparkle size={34} className="hero-star s1" />
          <Sparkle size={20} className="hero-star s2" />
          <div className="wrapper">
            <p className="eyebrow">Portfolio · {new Date().getFullYear()}</p>
            <h1 className="display hero-name">
              Denuri
              <span className="hero-line2">Thihansa</span>
            </h1>
            <p className="hero-bio">
              I design clean, friendly interfaces in Figma, and I can build them too. Front-end
              know-how helps me design with both users and developers in mind.
            </p>
            <div className="hero-links">
              <a href={`mailto:${site.email}`} className="btn btn-fill">Get in touch</a>
              <a href={site.cv} download className="btn btn-line">Download CV</a>
            </div>
          </div>
        </header>

        {/* About */}
        <section className="about theme-butter" id="about">
          <div className="wrapper about-inner">
            <div className="portrait">
              <svg className="orbit" viewBox="0 0 400 400" fill="none" aria-hidden="true">
                <ellipse cx="200" cy="200" rx="190" ry="120" transform="rotate(-24 200 200)" stroke="currentColor" strokeWidth="1.6" />
                <ellipse cx="200" cy="200" rx="175" ry="105" transform="rotate(30 200 200)" stroke="currentColor" strokeWidth="1.6" strokeDasharray="3 7" />
              </svg>
              <Sparkle size={34} className="pd pd1" />
              <Sparkle size={20} className="pd pd2" />
              <Sparkle size={26} className="pd pd3" />
              <Sparkle size={16} className="pd pd4" />
              <Squiggle className="pd pd5" />
              <span className="portrait-blob" aria-hidden="true" />
              <span className="portrait-letter" aria-hidden="true">D</span>
              <Thumb src={site.photo} alt={`Portrait of ${site.name}`} className="portrait-img" />
              <p className="hand tag t1">curious</p>
              <p className="hand tag t2">detail-minded</p>
              <p className="hand tag t3">design + code</p>
              <p className="hand tag t4">creative</p>
              <p className="hand pd-note">that&apos;s me!<Arrow className="pd-note-arrow" /></p>
            </div>

            <div className="about-text">
              <p className="eyebrow">About me</p>
              <h2 className="display about-title">Hello, I&apos;m Denuri.</h2>
              <Squiggle className="squig" />
              <p>
                I&apos;m a UI/UX designer and IT graduate with experience designing mobile and web
                interfaces using Figma.
              </p>
              <p>
                I enjoy creating clean, user-friendly experiences and turning ideas into practical
                interface designs. My background in front-end development helps me design with both
                users and developers in mind.
              </p>
              <p>
                I&apos;m looking for opportunities in UI/UX engineering and creative roles, where I can
                work across design, development and visual storytelling.
              </p>

              <dl className="bg-list">
                {background.map((b) => (
                  <div key={b.label}>
                    <dt>{b.label}</dt>
                    <dd>
                      <strong>{b.title}</strong>
                      <span>{b.sub}</span>
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </section>

        {/* Skills */}
        <section className="skills theme-blue" id="skills">
          <Sparkle size={30} className="hero-star s1" />
          <Sparkle size={18} className="hero-star s2" />
          <div className="wrapper">
            <p className="eyebrow">Skills</p>
            <h2 className="display skills-title">
              What I <em>work with.</em>
            </h2>
            <Squiggle className="squig" />

            <ul className="tool-tiles" aria-label="Tools I use">
              {allTools.map((t) => (
                <li key={t.name} className="tool-tile">
                  <ToolIcon name={t.icon} size={30} />
                  <span>{t.name}</span>
                </li>
              ))}
            </ul>

            <ul className="chips" aria-label="Design and development skills">
              {skills.map((s) => (
                <li key={s} className="chip">{s}</li>
              ))}
            </ul>
            <p className="hand skills-note">always learning more <Arrow className="skills-arrow" /></p>
          </div>
        </section>

        <Work />

        <Playground />

        {/* Contact */}
        <section className="contact theme-choc" id="contact">
          <Sparkle size={30} className="hero-star s1" />
          <Sparkle size={18} className="hero-star s3" />
          <div className="wrapper">
            <p className="eyebrow">Contact</p>
            <h2 className="display contact-title">
              Let&apos;s make<br />
              <em>something good.</em>
            </h2>
            <p className="contact-sub">Open to full-time roles and graduate opportunities.</p>
            <a href={`mailto:${site.email}`} className="btn btn-fill">Say hello</a>

            <ul className="social" aria-label="Find me online">
              <Social href={`mailto:${site.email}`} icon="gmail" label={`Email ${site.email}`} />
              <Social href={site.linkedin} icon="linkedin" label="LinkedIn" hint="Add your LinkedIn URL in data/content.js" />
              <Social href={site.instagram} icon="instagram" label="Instagram" hint="Add your Instagram URL in data/content.js" />
            </ul>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}
