// Small line drawings used as placeholders until you add your own images.
export default function Motif({ name }) {
  const common = { width: "100%", height: "100%", viewBox: "0 0 120 120", fill: "none", stroke: "currentColor", strokeWidth: 3, strokeLinecap: "round", strokeLinejoin: "round", "aria-hidden": true };
  switch (name) {
    case "poster":
      return (
        <svg {...common}>
          <rect x="30" y="10" width="60" height="100" rx="4" />
          <circle cx="60" cy="42" r="14" />
          <path d="M42 74h36M46 84h28M50 94h20" />
        </svg>
      );
    case "social":
      return (
        <svg {...common}>
          <rect x="22" y="22" width="76" height="76" rx="14" />
          <circle cx="60" cy="54" r="14" />
          <path d="M38 82h44" />
          <circle cx="82" cy="36" r="3" fill="currentColor" />
        </svg>
      );
    case "carousel":
      return (
        <svg {...common}>
          <rect x="8" y="26" width="38" height="52" rx="6" />
          <rect x="41" y="20" width="38" height="52" rx="6" fill="none" />
          <rect x="74" y="26" width="38" height="52" rx="6" />
          <circle cx="50" cy="96" r="3" fill="currentColor" />
          <circle cx="60" cy="96" r="3" />
          <circle cx="70" cy="96" r="3" />
        </svg>
      );
    case "brand":
      return (
        <svg {...common}>
          <circle cx="46" cy="52" r="26" />
          <rect x="52" y="42" width="44" height="44" rx="6" />
          <path d="M30 96l16-24 16 24z" />
        </svg>
      );
    case "type":
      return (
        <svg viewBox="0 0 120 120" width="100%" height="100%" aria-hidden="true">
          <text x="60" y="82" textAnchor="middle" fontSize="76" fontStyle="italic" fill="currentColor" fontFamily="var(--ff-display)">Aa</text>
        </svg>
      );
    case "campaign":
      return (
        <svg {...common}>
          <circle cx="60" cy="60" r="12" />
          <circle cx="60" cy="60" r="28" />
          <circle cx="60" cy="60" r="46" />
          <path d="M60 14v12M60 94v12M14 60h12M94 60h12" />
        </svg>
      );
    default:
      return (
        <svg {...common}>
          <rect x="6" y="34" width="30" height="46" rx="4" />
          <rect x="45" y="34" width="30" height="46" rx="4" />
          <rect x="84" y="34" width="30" height="46" rx="4" />
          <path d="M36 57h9M75 57h9" />
          <path d="M20 96c10-8 20 8 30 0s20 8 30 0 20 8 20 0" />
        </svg>
      );
  }
}
