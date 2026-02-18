import React, { memo, useMemo } from "react";
import { motion, useReducedMotion } from "framer-motion";

const MagicCard = ({
  children,
  className = "",
  themeColors,
  enableAmbientLight = true,
}) => {
  const reduceMotion = useReducedMotion();

  // ✅ Fallbacks (évite "Cannot read properties of undefined")
  const colors = useMemo(() => {
    const primary = themeColors?.primaryColor || "#8B5CF6";
    const secondary = themeColors?.secondary || "#0EA5E9";
    const cardBg = themeColors?.cardBg || "rgba(17,17,17,0.9)";
    const border = themeColors?.border || "rgba(255,255,255,0.12)";
    return { primary, secondary, cardBg, border };
  }, [themeColors]);

  const conic = useMemo(
    () =>
      `conic-gradient(
        from 0deg,
        transparent 0%,
        transparent 18%,
        ${colors.primary} 40%,
        #f97316 52%,
        #a855f7 62%,
        ${colors.secondary} 72%,
        transparent 84%,
        transparent 100%
      )`,
    [colors.primary, colors.secondary]
  );

  return (
    <div className={`group relative rounded-3xl overflow-hidden ${className} p-[1px]`}>
      {/* ✅ Rotating Gradient Border */}
      <motion.div
        className="absolute inset-[-50%] pointer-events-none"
        animate={reduceMotion ? {} : { rotate: 360 }}
        transition={
          reduceMotion
            ? undefined
            : { repeat: Infinity, duration: 5, ease: "linear" }
        }
        style={{ background: conic }}
      />

      {/* ✅ Glow (optionnel, plus soft) */}
      {enableAmbientLight && (
        <motion.div
          className="absolute inset-[-50%] pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-500 blur-2xl"
          animate={reduceMotion ? {} : { rotate: 360 }}
          transition={
            reduceMotion
              ? undefined
              : { repeat: Infinity, duration: 5, ease: "linear" }
          }
          style={{ background: conic }}
        />
      )}

      {/* ✅ Card Content */}
      <div
        className="relative h-full rounded-[23px] p-6 md:p-8 z-10 overflow-hidden border"
        style={{
          backgroundColor: colors.cardBg,
          borderColor: `${colors.border}`,
          backdropFilter: "blur(10px)",
          WebkitBackdropFilter: "blur(10px)",
        }}
      >
        {/* Glass overlay */}
        <div className="absolute inset-0 bg-white/[0.02] pointer-events-none" />

        {/* Ambient light blob */}
        {enableAmbientLight && (
          <div
            className="absolute -top-24 -right-24 w-80 h-80 rounded-full blur-[90px] pointer-events-none opacity-70"
            style={{ backgroundColor: `${colors.primary}22` }}
          />
        )}

        <div className="relative z-20 w-full h-full">{children}</div>
      </div>
    </div>
  );
};

export default memo(MagicCard);
