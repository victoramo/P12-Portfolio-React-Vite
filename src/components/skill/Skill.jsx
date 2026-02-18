import React, { useState } from "react";
import { useSelector } from "react-redux";
import { motion, AnimatePresence } from "framer-motion";
import SectionHeader from "../SectionHeader";
import MagicCard from "../ui/MagicCard";

const SkillsSection = () => {
  const { themeColors, theme } = useSelector((state) => state.themeReducer);
  const [hoveredTech, setHoveredTech] = useState(null);

  const techCategories = {
    qaCore: {
      title: "QA Core (Méthodo & Livraison)",
      description:
        "Stratégie de test, conception des scénarios, exécution, non-régression, traçabilité et Go/No-Go.",
      icons: [
        {
          name: "Test Strategy",
          src: "https://img.icons8.com/color/96/test-passed.png",
          tooltipColor: "#22C55E",
        },
        {
          name: "Test Design",
          src: "https://img.icons8.com/color/96/flow-chart.png",
          tooltipColor: "#60A5FA",
        },
        {
          name: "Bug Tracking",
          src: "https://img.icons8.com/color/96/bug.png",
          tooltipColor: "#F97316",
        },
        {
          name: "Agile / SAFe",
          src: "https://img.icons8.com/color/96/sprint-iteration.png",
          tooltipColor: "#A78BFA",
        },
        {
          name: "Traceability",
          src: "https://img.icons8.com/color/96/link--v1.png",
          tooltipColor: "#06B6D4",
        }
      ],
    },

    tooling: {
      title: "Outils (Test Management & Collaboration)",
      description:
        "Gestion de campagne, suivi des anomalies et collaboration multi-équipes.",
      icons: [
        {
          name: "Azure DevOps",
          src: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/azuredevops/azuredevops-original.svg",
          tooltipColor: "#0078D7",
        },
        {
          name: "Jira",
          src: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/jira/jira-original.svg",
          tooltipColor: "#0052CC",
        },
        {
          name: "Xray",
          src: "./public/icons/xray.svg",
          tooltipColor: "#0052CC",
        },
        {
          name: "Confluence",
          src: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/confluence/confluence-original.svg",
          tooltipColor: "#0052CC",
        },
        {
          name: "Trello",
          src: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/trello/trello-plain.svg",
          tooltipColor: "#0A66C2",
        },
        {
          name: "BrowserStack",
          src: "./public/icons/BrowserStack.svg",
          tooltipColor: "#F97316",
        }
      ],
    },

    apiDataAuto: {
      title: "API • Data • Automation",
      description:
        "Tests API, validation des contrats, cohérence de données (SQL) et automatisation progressive.",
      icons: [
        {
          name: "Postman",
          src: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/postman/postman-original.svg",
          tooltipColor: "#FF6C37",
        },
        {
          name: "Swagger / OpenAPI",
          src: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/swagger/swagger-original.svg",
          tooltipColor: "#85EA2D",
        },
        {
          name: "SQL (MySQL)",
          src: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mysql/mysql-original.svg",
          tooltipColor: "#4479A1",
        },
        {
          name: "Cypress",
          src: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/cypressio/cypressio-original.svg",
          tooltipColor: "#17202C",
        },
        {
          name: "Playwright",
          src: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/playwright/playwright-original.svg",
          tooltipColor: "#43B02A",
        }
      ],
    },
  };

  return (
    <section
      className="py-20 px-4 sm:px-8 lg:px-12 relative overflow-hidden"
      style={{ backgroundColor: themeColors.bg }}
      id="skills"
    >
      {/* Background Grid */}
      <div
        className="absolute inset-0 z-0 pointer-events-none"
        style={{
          backgroundImage: `linear-gradient(to right, ${themeColors.primaryColor}15 1px, transparent 1px),
                            linear-gradient(to bottom, ${themeColors.primaryColor}15 1px, transparent 1px)`,
          backgroundSize: "40px 40px",
          maskImage:
            "linear-gradient(to bottom, transparent, black 10%, black 90%, transparent)",
          WebkitMaskImage:
            "linear-gradient(to bottom, transparent, black 10%, black 90%, transparent)",
        }}
      />

      <div className="max-w-7xl mx-auto relative z-10">
        <SectionHeader
          title={"Mes"}
          highlight={"Compétences"}
          subtitle={"Méthodes, outils et stack QA pour sécuriser la qualité de bout en bout"}
        />

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {Object.entries(techCategories).map(([key, category], i) => (
            <motion.div
              key={key}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.2 }}
              className="h-full"
            >
              <MagicCard
                themeColors={themeColors}
                enableAmbientLight={false}
                className="h-full"
              >
                <div className="mb-8 relative z-10">
                  <h3
                    className="text-2xl font-bold mb-3"
                    style={{ color: themeColors.primaryColor }}
                  >
                    {category.title}
                  </h3>
                  <p
                    className="text-sm font-medium opacity-80"
                    style={{ color: themeColors.summeryText }}
                  >
                    {category.description}
                  </p>
                </div>

                <div className="flex flex-wrap gap-4 relative z-10">
                  {category.icons.map((tech) => (
                    <div
                      key={tech.name}
                      className="relative flex flex-col items-center justify-center cursor-pointer"
                      onMouseEnter={() => setHoveredTech(tech.name)}
                      onMouseLeave={() => setHoveredTech(null)}
                    >
                      <div
                        className="w-14 h-14 sm:w-16 sm:h-16 flex items-center justify-center rounded-2xl transition-all duration-300"
                        style={{
                          backgroundColor: `${themeColors.bg}`,
                          border:
                            hoveredTech === tech.name
                              ? `1px solid ${tech.tooltipColor}`
                              : `1px solid ${themeColors.border}40`,
                          boxShadow:
                            hoveredTech === tech.name
                              ? `0 0 15px ${tech.tooltipColor}60`
                              : `0 4px 10px rgba(0,0,0,0.2)`,
                        }}
                      >
                        <img
                          src={tech.src}
                          alt={tech.name}
                          className="w-8 h-8 sm:w-9 sm:h-9 object-contain z-10 relative"
                          loading="lazy"
                          style={{
                            filter: theme === "dark" ? "brightness(0.95)" : "none",
                          }}
                        />
                      </div>

                      <AnimatePresence>
                        {hoveredTech === tech.name && (
                          <motion.div
                            initial={{ opacity: 0, y: 10, scale: 0.8 }}
                            animate={{ opacity: 1, y: 0, scale: 1 }}
                            exit={{ opacity: 0, scale: 0.8 }}
                            className="absolute -top-10 left-1/2 -translate-x-1/2 px-3 py-1.5 rounded-lg text-xs font-bold text-white whitespace-nowrap z-50 pointer-events-none"
                            style={{ backgroundColor: tech.tooltipColor }}
                          >
                            {tech.name}
                            <div
                              className="absolute top-full left-1/2 -translate-x-1/2 w-0 h-0 border-4 border-transparent"
                              style={{ borderTopColor: tech.tooltipColor }}
                            />
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  ))}
                </div>
              </MagicCard>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default SkillsSection;
