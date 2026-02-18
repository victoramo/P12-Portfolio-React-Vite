import React, { memo, useState, useEffect } from "react";
import { useSelector } from "react-redux";
import { motion } from "framer-motion";
import slide from "../../data/myInfo.json";

const ScrambleText = ({ words, wait = [1000, 3000, 2000], themeColors }) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [displayText, setDisplayText] = useState("");
  const [isScrambling, setIsScrambling] = useState(true);
  const [showCursor, setShowCursor] = useState(true);

  const chars =
    "!@#$%^&*()_+-=[]{}|;:,.<>?/~`ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789";

  useEffect(() => {
    const targetText = words[currentIndex];
    let iterations = 0;
    const maxIterations = targetText.length * 2;

    setIsScrambling(true);
    setShowCursor(false);

    const scrambleInterval = setInterval(() => {
      setDisplayText(
        targetText
          .split("")
          .map((char, index) => {
            if (index < iterations / 2) return targetText[index];
            return chars[Math.floor(Math.random() * chars.length)];
          })
          .join("")
      );

      iterations += 1;

      if (iterations >= maxIterations) {
        clearInterval(scrambleInterval);
        setDisplayText(targetText);
        setIsScrambling(false);
        setShowCursor(true);

        const currentWait = Array.isArray(wait)
          ? wait[currentIndex % wait.length]
          : wait;

        setTimeout(() => {
          setCurrentIndex((prev) => (prev + 1) % words.length);
        }, currentWait);
      }
    }, 30);

    return () => clearInterval(scrambleInterval);
  }, [currentIndex, words, wait]);

  return (
    <span className="font-bold relative inline-flex items-center font-mono">
      {displayText}
      <motion.span
        animate={{
          opacity: showCursor && !isScrambling ? [0, 1, 0] : isScrambling ? 1 : 0,
        }}
        transition={{ duration: 0.8, repeat: Infinity, ease: "linear" }}
        style={{
          color: themeColors?.primaryColor,
          height: "1em",
          width: "2px",
          backgroundColor: themeColors?.primaryColor,
          display: "inline-block",
          marginLeft: "4px",
        }}
      />
    </span>
  );
};

function LeftContent() {
  const { themeColors } = useSelector((state) => state.themeReducer);

  return (
    <div className="w-full lg:w-1/2 mx-auto shrink-0 lg:mx-0 py-8 lg:py-12 order-2 lg:order-1 text-center lg:text-left">
      {/* Badge */}
      <div className="mt-0">
        <div className="flex flex-col sm:flex-row justify-center lg:justify-start space-y-2 sm:space-y-0 sm:space-x-6 items-center lg:items-start">
          <span
            className="rounded-full px-3 py-1 text-sm/6 font-semibold"
            style={{
              backgroundColor: `${themeColors.primaryColor}1a`,
              border: `1px solid ${themeColors.primaryColor}33`,
              color: themeColors.primaryColor,
            }}
          >
            {slide.badge}
          </span>
        </div>
      </div>

      {/* Heading */}
      <div className="mt-6 sm:mt-4">
        <h1
          className="font-bold text-3xl md:text-5xl md:leading-tight max-w-3xl mx-auto"
          style={{ color: themeColors.text }}
        >
          Salut, moi c’est{" "}
          <span style={{ color: themeColors.primaryColor }}> Boukersi.Aomar</span> <br />
          Spécialisé en <br />{" "}
          <span>
            <ScrambleText
              words={[
                "Tests fonctionnels/UX",
                "Tests API",
                "E2E-Automation (en progression)",
              ]}
              wait={[1200, 2600, 2200, 2400]}
              themeColors={themeColors}
            />
          </span>
        </h1>
      </div>

      {/* Subtitle */}
      <div className="mt-6 sm:mt-4 max-w-md mx-auto lg:mx-0">
        <p
          className="text-sm md:text-base max-w-2xl mt-8"
          style={{ color: themeColors.summeryText }}
        >
          {slide.subtitle}
        </p>
      </div>

      {/* Buttons */}
      <div className="mt-8 flex flex-wrap justify-center lg:justify-start sm:flex-row gap-4">
        <a href="/#projects">
          <button
            className="px-6 py-3 text-white font-medium rounded-lg transition-transform duration-300 ease-in-out hover:scale-105 hover:shadow-2xl cursor-pointer"
            style={{
              background: `linear-gradient(to right, ${themeColors.primaryColor}, ${themeColors.secondary})`,
              boxShadow: `0 0 15px ${themeColors.primaryColor}4D`,
            }}
          >
            Voir mes missions
          </button>
        </a>

        <a href="/BOUKERSI-Resume_2026.pdf" target="_blank" rel="noreferrer">
          <button
            className="px-6 py-3 font-medium rounded-lg transition-colors duration-300 ease-in-out hover:bg-[--primary] hover:text-white cursor-pointer"
            style={{
              border: `1px solid ${themeColors.primaryColor}`,
              color: themeColors.primaryColor,
              backgroundColor: `${themeColors.primaryColor}1a`,
              "--primary": themeColors.primaryColor,
            }}
          >
            Télécharger mon CV
          </button>
        </a>

        <a href="/#contact">
          <button
            className="px-6 py-3 font-medium rounded-lg transition-colors duration-300 ease-in-out hover:bg-[--primary] hover:text-white cursor-pointer"
            style={{
              border: `1px solid ${themeColors.primaryColor}`,
              color: themeColors.primaryColor,
              backgroundColor: `${themeColors.primaryColor}10`,
              "--primary": themeColors.primaryColor,
            }}
          >
            Me contacter
          </button>
        </a>
      </div>
    </div>
  );
}

export default memo(LeftContent);
