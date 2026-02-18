import React, { memo } from "react";
import { useSelector } from "react-redux";
import { motion } from "framer-motion";
import MagicCard from "../ui/MagicCard";
import {
  LuBrainCircuit,
  LuZap,
  LuShieldCheck,
  LuActivity,
  LuLayers,
  LuHeart,
  LuCode,
} from "react-icons/lu";

function RightSideContent() {
  const { themeColors } = useSelector((state) => state.themeReducer);

  const approachCards = [
    {
      icon: <LuBrainCircuit />,
      title: "Approche orientée risques",
      description:
        "Je priorise les parcours critiques et les interfaces à fort impact pour sécuriser les releases.",
    },
    {
      icon: <LuLayers />,
      title: "Traçabilité & couverture",
      description:
        "Exigences ↔ Tests ↔ Anomalies : visibilité claire sur la couverture et l’état qualité.",
    },
    {
      icon: <LuActivity />,
      title: "Anomalies & validation",
      description:
        "Qualification précise, preuves, criticité/priorité, retest et validation des correctifs.",
    },
    {
      icon: <LuShieldCheck />,
      title: "Qualité & conformité",
      description:
        "Stabilité, données, contrôles et exigences : je sécurise ce qui doit l’être.",
    },
  ];

  const Highlight = ({ children }) => (
    <span
      style={{ color: themeColors.primaryColor }}
      className="font-semibold relative inline-block group"
    >
      {children}
      <span className="absolute bottom-0 left-0 w-full h-[1px] bg-current scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left"></span>
    </span>
  );

  return (
    <div className="lg:w-1/2">
      <div className="sticky top-24">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="mb-12"
        >
          <h3
            className="text-3xl font-bold mb-6 flex items-center"
            style={{ color: themeColors.primaryColor }}
          >
            <LuCode className="mr-3" />
            Profil & Valeur ajoutée
          </h3>

          <MagicCard themeColors={themeColors} enableAmbientLight={false}>
            <ul
              className="space-y-4 text-lg leading-relaxed relative z-10"
              style={{ color: themeColors.summeryText }}
            >
              <li className="flex gap-3">
                <LuLayers
                  className="w-6 h-6 mt-1 flex-shrink-0 opacity-80"
                  style={{ color: themeColors.primaryColor }}
                />
                <span>
                  <Highlight>Qualité end-to-end</Highlight> : revue d’exigences,
                  conception des scénarios, exécution, non-régression et Go/No-Go.
                </span>
              </li>

              <li className="flex gap-3">
                <LuZap
                  className="w-6 h-6 mt-1 flex-shrink-0 opacity-80"
                  style={{ color: themeColors.primaryColor }}
                />
                <span>
                  <Highlight>Interfaces & flux</Highlight> : tests d’intégration
                  (API / fichiers / pipelines) et validation des données.
                </span>
              </li>

              <li className="flex gap-3">
                <LuActivity
                  className="w-6 h-6 mt-1 flex-shrink-0 opacity-80"
                  style={{ color: themeColors.primaryColor }}
                />
                <span>
                  <Highlight>Gestion d’anomalies</Highlight> : qualification,
                  preuves, priorisation, suivi (Azure DevOps / Jira) et validation.
                </span>
              </li>

              <li className="flex gap-3">
                <LuShieldCheck
                  className="w-6 h-6 mt-1 flex-shrink-0 opacity-80"
                  style={{ color: themeColors.primaryColor }}
                />
                <span>
                  <Highlight>Orientation automatisation</Highlight> : montée en
                  compétence Cypress/Playwright/Selenium IDE pour accélérer la TNR.
                </span>
              </li>
            </ul>
          </MagicCard>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 mb-10">
          {approachCards.map((card, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              viewport={{ once: true }}
            >
              <MagicCard className="h-full" themeColors={themeColors} enableAmbientLight={false}>
                <div
                  className="w-12 h-12 rounded-lg mb-4 flex items-center justify-center text-2xl relative z-10 transition-transform duration-300 group-hover:scale-110 group-hover:rotate-3"
                  style={{
                    backgroundColor: `${themeColors.primaryColor}15`,
                    color: themeColors.primaryColor,
                    boxShadow: `0 0 20px ${themeColors.primaryColor}20`,
                  }}
                >
                  {card.icon}
                </div>

                <h4
                  className="text-lg font-bold mb-2 relative z-10"
                  style={{ color: themeColors.primaryColor }}
                >
                  {card.title}
                </h4>

                <p
                  className="text-sm relative z-10 leading-relaxed"
                  style={{ color: themeColors.summeryText }}
                >
                  {card.description}
                </p>
              </MagicCard>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          viewport={{ once: true }}
          className="mt-8"
        >
          <MagicCard themeColors={themeColors} enableAmbientLight={false}>
            <h4
              className="text-lg font-bold mb-4 flex items-center gap-2 relative z-10"
              style={{ color: themeColors.primaryColor }}
            >
              <LuHeart className="animate-pulse" />
              En ce moment
            </h4>

            <div className="flex flex-wrap gap-3 relative z-10">
              {[
                "Automation : Cypress / Playwright",
                "API Testing : Postman / Swagger",
                "Data & SQL : contrôles & cohérence",
                "Templates QA : PV, TNR, critères entrée/sortie",
                "Veille IA appliquée au test",
              ].map((item, i) => (
                <span
                  key={i}
                  className="px-4 py-2 text-xs font-semibold rounded-lg transition-all duration-300 hover:scale-105 cursor-default"
                  style={{
                    backgroundColor: `${themeColors.primaryColor}10`,
                    color: themeColors.primaryColor,
                    border: `1px solid ${themeColors.primaryColor}30`,
                    boxShadow: `0 0 10px ${themeColors.primaryColor}10`,
                  }}
                >
                  {item}
                </span>
              ))}
            </div>
          </MagicCard>
        </motion.div>
      </div>
    </div>
  );
}

export default memo(RightSideContent);
