import React, { memo } from "react";
import { useSelector } from "react-redux";
import { education, experience } from '../../data/myInfo.json'
import EducationCard from "./EducationCard";
import { motion } from "framer-motion";

function EducationTimeLine() {
  const { themeColors } = useSelector((state) => state.themeReducer);

  // Animation variants for container
  const containerVariants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2
      }
    }
  };

  return (
    <div className="lg:sticky top-24 h-fit lg:w-1/2">
      {/* Work Experience Section */}
      <motion.div
        initial="hidden"
        whileInView="show"
        viewport={{ once: true }}
        variants={containerVariants}
        className="mb-16 relative"
      >
        <h3
          className="text-3xl font-bold mb-10 flex items-center relative z-20"
          style={{ color: themeColors.primaryColor }}
        >
          <span
            className="w-10 h-10 rounded-xl mr-5 flex items-center justify-center backdrop-blur-md"
            style={{
              backgroundColor: `${themeColors.primaryColor}10`,
              border: `1px solid ${themeColors.primaryColor}50`,
              boxShadow: `0 0 20px ${themeColors.primaryColor}20`,
            }}
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
            </svg>
          </span>
          Work Experience
        </h3>

        <div className="relative">
          {/* Animated Timeline Line - Center Aligned at 20px (left-19px + 1px center) */}
          <motion.div
            className="absolute left-[19px] top-2 bottom-0 w-[2px] rounded-full origin-top"
            initial={{ scaleY: 0 }}
            whileInView={{ scaleY: 1 }}
            transition={{ duration: 1.5, ease: "easeInOut" }}
            style={{
              background: `linear-gradient(to bottom, ${themeColors.primaryColor}, transparent)`,
              boxShadow: `0 0 10px ${themeColors.primaryColor}`,
            }}
          />

          <div className="space-y-12">
            {experience.map((item, index) => (
              <EducationCard key={index} item={item} index={index} />
            ))}
          </div>
        </div>
      </motion.div>

      {/* Education Background Section */}
      <motion.div
        initial="hidden"
        whileInView="show"
        viewport={{ once: true }}
        variants={containerVariants}
        className="relative"
      >
        <h3
          className="text-3xl font-bold mb-10 flex items-center relative z-20"
          style={{ color: themeColors.primaryColor }}
        >
          <span
            className="w-10 h-10 rounded-xl mr-5 flex items-center justify-center backdrop-blur-md"
            style={{
              backgroundColor: `${themeColors.primaryColor}10`,
              border: `1px solid ${themeColors.primaryColor}50`,
              boxShadow: `0 0 20px ${themeColors.primaryColor}20`,
            }}
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path d="M12 14l9-5-9-5-9 5 9 5z" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
              <path d="M12 14l6.16-3.422a12.083 12.083 0 01.665 6.479A11.952 11.952 0 0012 20.055a11.952 11.952 0 00-6.824-2.998 12.078 12.078 0 01.665-6.479L12 14z" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 14l9-5-9-5-9 5 9 5zm0 0l6.16-3.422a12.083 12.083 0 01.665 6.479A11.952 11.952 0 0012 20.055a11.952 11.952 0 00-6.824-2.998 12.078 12.078 0 01.665-6.479L12 14zm-4 6v-7.5l4-2.222" />
            </svg>
          </span>
          Education Background
        </h3>

        <div className="relative">
          {/* Animated Timeline Line - Center Aligned at 20px */}
          <motion.div
            className="absolute left-[19px] top-2 bottom-0 w-[2px] rounded-full origin-top"
            initial={{ scaleY: 0 }}
            whileInView={{ scaleY: 1 }}
            transition={{ duration: 1.5, ease: "easeInOut" }}
            style={{
              background: `linear-gradient(to bottom, ${themeColors.primaryColor}, transparent)`,
              boxShadow: `0 0 10px ${themeColors.primaryColor}`,
            }}
          />

          <div className="space-y-12">
            {education.map((item, index) => (
              <EducationCard key={index} item={item} index={index} />
            ))}
          </div>
        </div>
      </motion.div>
    </div>
  );
}

export default memo(EducationTimeLine);
