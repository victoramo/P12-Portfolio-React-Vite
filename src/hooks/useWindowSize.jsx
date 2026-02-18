import { useEffect, useState } from "react";

const getSize = () => {
  // ✅ SSR safe
  if (typeof window === "undefined") {
    return { width: 0, height: 0 };
  }
  return { width: window.innerWidth, height: window.innerHeight };
};

function useWindowSize({ debounceMs = 0 } = {}) {
  const [windowSize, setWindowSize] = useState(getSize);

  useEffect(() => {
    if (typeof window === "undefined") return;

    let t = null;

    const onResize = () => {
      const next = getSize();

      // ✅ évite setState si rien ne change
      setWindowSize((prev) => {
        if (prev.width === next.width && prev.height === next.height) return prev;
        return next;
      });
    };

    const handler = debounceMs
      ? () => {
          if (t) clearTimeout(t);
          t = setTimeout(onResize, debounceMs);
        }
      : onResize;

    // ✅ resize + orientation change (mobile)
    window.addEventListener("resize", handler, { passive: true });
    window.addEventListener("orientationchange", handler, { passive: true });

    // ✅ init
    onResize();

    return () => {
      if (t) clearTimeout(t);
      window.removeEventListener("resize", handler);
      window.removeEventListener("orientationchange", handler);
    };
  }, [debounceMs]);

  return windowSize;
}

export default useWindowSize;
