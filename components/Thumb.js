"use client";

import { useEffect, useRef, useState } from "react";

// Shows an image, and quietly hides it if the file is missing.
// The check runs after the page loads too, because a failed image can finish
// loading before React is ready to listen for the error.
export default function Thumb({ src, alt, className }) {
  const ref = useRef(null);
  const [broken, setBroken] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (el && el.complete && el.naturalWidth === 0) setBroken(true);
  }, [src]);

  if (broken) return null;

  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      ref={ref}
      src={src}
      alt={alt}
      className={className}
      loading="lazy"
      onError={() => setBroken(true)}
    />
  );
}
