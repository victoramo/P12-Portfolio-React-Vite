import React, { useMemo, useState } from "react";
import { useSelector } from "react-redux";
import { motion, useReducedMotion } from "framer-motion";
import { LuLock, LuShieldCheck } from "react-icons/lu";

const SecuritySection = () => {
  const { themeColors, theme } = useSelector((state) => state.themeReducer);
  const reduceMotion = useReducedMotion();
  const [videoOk, setVideoOk] = useState(true);

  const bg = useMemo(() => {
    // Base : ton background de thème + un léger “cyber glow”
    const glowA =
      theme === "dark"
        ? `${themeColors.primaryColor}1A` // ~10%
        : `${themeColors.primaryColor}12`; // ~7%
    const glowB =
      theme === "dark" ? `${themeColors.secondary}14` : `${themeColors.secondary}0F`;

    return {
      backgroundColor: themeColors.bg,
      backgroundImage: `
        radial-gradient(circle at 20% 25%, ${glowA}, transparent 55%),
        radial-gradient(circle at 80% 35%, ${glowB}, transparent 60%)
      `,
    };
  }, [themeColors, theme]);

  return (
    <section className="relative py-20 overflow-hidden" style={bg}>
      {/* Video background (optionnel) */}
      {!reduceMotion && videoOk && (
        <div className="absolute inset-0 z-0 pointer-events-none">
          <video
            autoPlay
            loop
            muted
            playsInline
            preload="metadata"
            className="w-full h-full object-cover opacity-70"
            style={{
              mixBlendMode: "screen",
              filter: "brightness(0.85) contrast(1.15)",
            }}
            onError={() => setVideoOk(false)}
          >
            {/* Mets bien le fichier dans /public */}
            <source src="/encryption-bg.webm" type="video/webm" />
          </video>

          {/* Overlay pour lisibilité */}
          <div
            className="absolute inset-0"
            style={{
              background:
                theme === "dark"
                  ? "linear-gradient(to bottom, rgba(0,0,0,0.55), rgba(0,0,0,0.75))"
                  : "linear-gradient(to bottom, rgba(0,0,0,0.35), rgba(0,0,0,0.55))",
            }}
          />
        </div>
      )}

      {/* Content */}
      <div className="relative z-10 max-w-screen-xl mx-auto px-6 flex flex-col items-center justify-center min-h-[420px]">
        {/* Icon */}
        <motion.div
          initial={reduceMotion ? false : { scale: 0.85, opacity: 0 }}
          whileInView={reduceMotion ? {} : { scale: 1, opacity: 1 }}
          transition={{ duration: 0.6, type: "spring" }}
          viewport={{ once: true }}
          className="relative mb-8"
        >
          <div
            className="relative w-20 h-20 rounded-full flex items-center justify-center"
            style={{
              border: `2px solid ${themeColors.primaryColor}CC`,
              backgroundColor: `${themeColors.cardBg}80`,
              boxShadow: `0 0 24px ${themeColors.primaryColor}30`,
              backdropFilter: "blur(10px)",
              WebkitBackdropFilter: "blur(10px)",
            }}
          >
            <LuLock className="w-9 h-9" style={{ color: themeColors.primaryColor }} />
          </div>
        </motion.div>

        {/* Badge */}
        <motion.div
          initial={reduceMotion ? false : { y: 16, opacity: 0 }}
          whileInView={reduceMotion ? {} : { y: 0, opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.15 }}
          viewport={{ once: true }}
          className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full text-sm font-semibold"
          style={{
            border: `1px solid ${themeColors.primaryColor}66`,
            color: themeColors.primaryColor,
            backgroundColor: `${themeColors.primaryColor}10`,
            boxShadow: `0 0 18px ${themeColors.primaryColor}18`,
          }}
        >
          <LuShieldCheck className="w-5 h-5" />
          Sécurité & Conformité
        </motion.div>

        {/* Title + text */}
        <motion.div
          initial={reduceMotion ? false : { y: 18, opacity: 0 }}
          whileInView={reduceMotion ? {} : { y: 0, opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.25 }}
          viewport={{ once: true }}
          className="mt-8 text-center max-w-2xl"
        >
          <h3 className="text-3xl md:text-4xl font-bold" style={{ color: themeColors.text }}>
            Qualité <span style={{ color: themeColors.primaryColor }}>sécurisée</span> de bout en bout
          </h3>

          <p className="mt-4 text-sm md:text-base leading-relaxed" style={{ color: themeColors.summeryText }}>
            Je sécurise les parcours et les données via la revue d’exigences, la validation des droits/accès,
            les contrôles de flux d’intégration (API / fichiers), et des tests orientés risques
            (ex : erreurs, injection/XSS basique, traçabilité, conformité).
          </p>
        </motion.div>
      </div>
    </section>
  );
};

export default SecuritySection;
