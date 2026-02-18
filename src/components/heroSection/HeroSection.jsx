import React from "react";
import { useSelector } from "react-redux";
import ScrollingImages from "./ScrollingImages";
import LeftContent from "./LeftContent";

import {
  motion,
  useMotionValue,
  useMotionTemplate,
  useReducedMotion,
} from "framer-motion";

const HeroSection = () => {
  const { themeColors } = useSelector((state) => state.themeReducer);

  const shouldReduceMotion = useReducedMotion();

  let mouseX = useMotionValue(0);
  let mouseY = useMotionValue(0);

  function handleMouseMove({ currentTarget, clientX, clientY }) {
    if (shouldReduceMotion) return;
    let { left, top } = currentTarget.getBoundingClientRect();
    mouseX.set(clientX - left);
    mouseY.set(clientY - top);
  }

  const maskImage = useMotionTemplate`radial-gradient(circle 250px at ${mouseX}px ${mouseY}px, white 0%, transparent 80%)`;

  return (
    <section
      className="relative overflow-hidden group min-h-screen"
      id="home"
      onMouseMove={handleMouseMove}
      style={{ backgroundColor: themeColors.bg }}
    >
      {/* Background Grid */}
      <div
        className="absolute inset-0 z-0 pointer-events-none"
        style={{
          backgroundImage: `linear-gradient(to right, ${themeColors.primaryColor}22 1px, transparent 1px),
                            linear-gradient(to bottom, ${themeColors.primaryColor}22 1px, transparent 1px)`,
          backgroundSize: "40px 40px",
        }}
      />

      {/* Spotlight grid mask (désactivé si reduce motion) */}
      {!shouldReduceMotion && (
        <motion.div
          className="absolute inset-0 z-10 pointer-events-none"
          style={{
            backgroundImage: `linear-gradient(to right, ${themeColors.primaryColor} 1px, transparent 1px),
                              linear-gradient(to bottom, ${themeColors.primaryColor} 1px, transparent 1px)`,
            backgroundSize: "40px 40px",
            maskImage: maskImage,
            WebkitMaskImage: maskImage,
            opacity: 0.8,
          }}
        />
      )}

      {/* Spotlight glow (désactivé si reduce motion) */}
      {!shouldReduceMotion && (
        <motion.div
          className="absolute z-20 pointer-events-none blur-3xl rounded-full"
          style={{
            width: 300,
            height: 300,
            background: `radial-gradient(circle, ${themeColors.primaryColor}33 0%, transparent 70%)`,
            x: mouseX,
            y: mouseY,
            translateX: "-50%",
            translateY: "-50%",
          }}
        />
      )}

      <div className="relative w-full z-30">
        <div className="w-full transition-opacity duration-500 pt-20 md:pt-20 opacity-100 pointer-events-auto">
          <div className="block relative isolate h-full transition-all duration-300">
            <div className="relative mx-auto max-w-7xl py-6 px-6 h-full flex flex-col lg:flex-row lg:items-center lg:px-8 lg:gap-8 container">
              <LeftContent />
              <ScrollingImages />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
