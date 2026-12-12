import { useEffect, useState } from "react";

/**
 * A neutral local fallback for a broken or missing image URL.
 * It is a fixed placeholder, never a randomly generated picture of a product.
 */
const FALLBACK_IMAGE =
  "data:image/svg+xml;charset=utf-8," +
  encodeURIComponent(
    '<svg xmlns="http://www.w3.org/2000/svg" width="400" height="400" viewBox="0 0 400 400">' +
      '<rect width="400" height="400" fill="#EEF1F4"/>' +
      '<g fill="none" stroke="#B3BDC7" stroke-width="9" stroke-linecap="round" stroke-linejoin="round">' +
      '<rect x="118" y="132" width="164" height="136" rx="14"/>' +
      '<circle cx="164" cy="178" r="13"/>' +
      '<path d="M132 246l48-48 36 36 26-26 26 26"/>' +
      "</g></svg>",
  );

type Props = {
  src: string;
  alt: string;
  className?: string;
  /** Set for above-the-fold art so the browser does not defer it. */
  eager?: boolean;
};

export function SafeImage({ src, alt, className = "", eager = false }: Props) {
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    setFailed(false);
  }, [src]);

  return (
    <img
      src={!src || failed ? FALLBACK_IMAGE : src}
      alt={alt}
      loading={eager ? "eager" : "lazy"}
      decoding="async"
      onError={() => setFailed(true)}
      className={className}
    />
  );
}

export { FALLBACK_IMAGE };
