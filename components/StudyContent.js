import { Sparkle } from "./Doodles";
import Thumb from "./Thumb";

export const hasContent = (s) => s && (s.done?.length || s.concept?.length || s.images?.length || s.videos?.length);

// Shows one section of a case study: real work, proposed ideas, and images.
export default function StudyContent({ data }) {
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
      {data.videos?.length > 0 && (
        <div className="cs-figs cs-videos">
          {data.videos.map((v, i) => (
            <figure key={i}>
              <video src={v.src} poster={v.poster} controls playsInline loop preload="metadata" aria-label={v.caption || "Video"} />
              {v.caption && <figcaption>{v.caption}</figcaption>}
            </figure>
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
