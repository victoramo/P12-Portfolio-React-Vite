import React, { memo } from "react";
import { useSelector } from "react-redux";
import { motion } from "framer-motion";
import MagicCard from "../ui/MagicCard";
import TypingEffect from "../ui/TypingEffect";

function EducationCard({ item, index }) {
  const { themeColors } = useSelector((state) => state.themeReducer);
  const [isHovered, setIsHovered] = React.useState(false);

  return (
    <motion.div
      initial={{ opacity: 0, x: -20 }}
      whileInView={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      viewport={{ once: true }}
      className="flex relative pl-[50px] items-start group/card"
    >
      {/* Node */}
      <div
        className="absolute left-[14px] top-0 w-3 h-3 rounded-full z-10 transition-all duration-300 group-hover/card:scale-150"
        style={{
          backgroundColor: themeColors.bg,
          border: `2px solid ${themeColors.primaryColor}`,
          boxShadow: isHovered
            ? `0 0 15px ${themeColors.primaryColor}`
            : `0 0 5px ${themeColors.primaryColor}`,
        }}
      />

      <div
        className="w-full relative group"
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
      >
        <MagicCard themeColors={themeColors} className="w-full" enableAmbientLight={false}>
          {/* Header */}
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-4 gap-2 relative z-10">
            <h4 className="text-xl font-bold tracking-tight" style={{ color: "white" }}>
              {/* TypingEffect uniquement sur le titre (OK perf) */}
              <TypingEffect text={item.title} speed={25} />
            </h4>

            <span
              className="inline-flex px-3 py-1 text-xs font-medium rounded-full w-fit backdrop-blur-md"
              style={{
                backgroundColor: `${themeColors.primaryColor}10`,
                color: themeColors.primaryColor,
                border: `1px solid ${themeColors.primaryColor}20`,
                boxShadow: isHovered ? `0 0 10px ${themeColors.primaryColor}10` : "none",
              }}
            >
              {item.duration}
            </span>
          </div>

          {/* Location (texte simple = perf) */}
          <div className="flex items-center mb-4 text-sm font-medium relative z-10">
            <div
              className="p-1.5 rounded-md mr-2"
              style={{ backgroundColor: `${themeColors.primaryColor}10` }}
            >
              <svg
                className="w-4 h-4"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
                style={{ color: themeColors.primaryColor }}
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"
                />
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"
                />
              </svg>
            </div>
            <span style={{ color: "gray" }}>{item.location}</span>
          </div>

          {/* Description (texte simple = perf) */}
          {item.description && (
            <ul
              className="space-y-2 text-sm leading-relaxed relative z-10"
              style={{ color: themeColors.summeryText }}
            >
              {item.description.map((point, i) => (
                <li key={i} className="flex items-start">
                  <span
                    className="mt-2 mr-3 w-1.5 h-1.5 rounded-full flex-shrink-0"
                    style={{
                      backgroundColor: themeColors.primaryColor,
                      boxShadow: `0 0 5px ${themeColors.primaryColor}`,
                    }}
                  />
                  <span className="opacity-90" style={{ color: "rgb(209 213 219)" }}>
                    {point}
                  </span>
                </li>
              ))}
            </ul>
          )}
        </MagicCard>
      </div>
    </motion.div>
  );
}

export default memo(EducationCard);
