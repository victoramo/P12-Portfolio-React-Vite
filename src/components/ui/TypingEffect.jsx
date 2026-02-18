import React, { useEffect, useRef, useState } from "react";
import { useInView } from "framer-motion";

const TypingEffect = ({ text = "", speed = 20, delay = 0, className = "" }) => {
  const [displayedText, setDisplayedText] = useState("");
  const ref = useRef(null);

  // ✅ once: true → l’animation ne se rejoue pas en scroll
  const isInView = useInView(ref, { once: true, margin: "-10%" });

  useEffect(() => {
    if (!isInView) return;

    // reset si le texte change
    setDisplayedText("");

    let currentIndex = 0;
    let intervalId = null;

    const timeoutId = window.setTimeout(() => {
      intervalId = window.setInterval(() => {
        currentIndex += 1;

        if (currentIndex <= text.length) {
          setDisplayedText(text.slice(0, currentIndex));
        } else {
          window.clearInterval(intervalId);
          intervalId = null;
        }
      }, Math.max(5, speed)); // ✅ évite speed trop bas
    }, Math.max(0, delay) * 1000);

    return () => {
      window.clearTimeout(timeoutId);
      if (intervalId) window.clearInterval(intervalId);
    };
  }, [isInView, text, speed, delay]);

  const showCursor = isInView && displayedText.length < text.length;

  return (
    <span ref={ref} className={className}>
      {displayedText}
      {showCursor && <span className="animate-pulse">|</span>}
    </span>
  );
};

export default TypingEffect;
