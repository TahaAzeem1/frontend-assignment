import { useEffect, useRef, useState } from "react";

export default function LazyImage({ src, alt = "", className = "", ...rest }) {
  const ref = useRef(null);
  const [realSrc, setRealSrc] = useState("");

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const io = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setRealSrc(src);
          io.disconnect();
        }
      },
      { rootMargin: "200px" }
    );

    io.observe(el);
    return () => io.disconnect();
  }, [src]);

  return (
    <img
      ref={ref}
      src={realSrc}
      alt={alt}
      className={className}
      loading="lazy"
      decoding="async"
      {...rest}
    />
  );
}
