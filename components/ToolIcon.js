import { icons } from "../data/icons";

// Draws a tool icon in the surrounding text colour.
export default function ToolIcon({ name, size = 28 }) {
  const i = icons[name];
  if (!i) {
    return (
      <span className="tool-fallback" style={{ width: size, height: size }} aria-hidden="true">
        {name?.[0]?.toUpperCase()}
      </span>
    );
  }
  return (
    <svg
      width={size}
      height={size}
      viewBox={i.viewBox}
      fill={i.mode === "fill" ? "currentColor" : "none"}
      aria-hidden="true"
      dangerouslySetInnerHTML={{ __html: i.body }}
    />
  );
}
