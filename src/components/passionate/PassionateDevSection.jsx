import React from "react";
import { useSelector } from "react-redux";
import { motion } from "framer-motion";
import slide from "../../data/myInfo.json";

const PassionateDevSection = () => {
  const { themeColors } = useSelector((state) => state.themeReducer);

  return (
    <section
      className="py-16 px-6 md:px-10 lg:px-16"
      style={{ backgroundColor: themeColors.bg }}
      id="mindset"
    >
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        {/* Left Card - Profile & Intro */}
        <div className="lg:col-span-4 flex">
          <MagicCard className="w-full h-full" themeColors={themeColors}>
            <div className="flex flex-col h-full">
              {/* Profile Pill */}
              <div className="bg-[#000000] border border-white/5 rounded-2xl p-2 flex items-center gap-4 mb-8 w-fit pr-10 shadow-inner">
                <div className="relative w-12 h-12">
                  <div className="w-full h-full rounded-full overflow-hidden bg-gray-800">
                    <img
                      src={slide.image}
                      alt="Aomar Boukersi"
                      className="w-full h-full object-cover object-[center_20%]"
                      loading="lazy"
                      decoding="async"
                    />
                  </div>
                </div>

                <div>
                  <h3 className="font-bold text-white text-base">
                    Aomar Boukersi
                  </h3>
                  <p className="text-gray-400 text-xs">
                    Consultant QA / Test • Orientation automatisation
                  </p>
                </div>
              </div>

              <div className="relative z-10 mt-2">
                <h2
                  className="text-4xl md:text-3xl font-bold mb-6 leading-tight"
                  style={{ color: themeColors.text }}
                >
                  <span style={{ color: themeColors.primaryColor }}>
                    Quality-Driven
                  </span>
                  <br />
                  <span className="text-white">Tester &</span>
                  <br />
                  <span className="text-white">Continuous Improver</span>
                </h2>

                <p
                  className="leading-relaxed text-sm md:text-base"
                  style={{ color: themeColors.summeryText }}
                >
                  J’aide les équipes à livrer en confiance : exigence claire,
                  scénarios robustes, non-régression maîtrisée et décisions{" "}
                  <span style={{ color: themeColors.primaryColor, fontWeight: 600 }}>
                    Go/No-Go
                  </span>{" "}
                  basées sur des preuves.
                </p>
              </div>

              {/* mini bullets */}
              <div className="mt-8 space-y-3">
                {[
                  "Sécurisation E2E (web, intégrations, données)",
                  "API & flux (Swagger/Postman, fichiers, pipelines)",
                  "Gestion anomalies & priorisation (Jira / ADO / Squash)",
                  "Montée en compétence automatisation (Cypress/Playwright)",
                ].map((item, i) => (
                  <div
                    key={i}
                    className="flex items-start gap-3"
                    style={{ color: themeColors.summeryText }}
                  >
                    <span
                      className="mt-2 w-1.5 h-1.5 rounded-full shrink-0"
                      style={{
                        backgroundColor: themeColors.primaryColor,
                        boxShadow: `0 0 10px ${themeColors.primaryColor}55`,
                      }}
                    />
                    <span className="text-sm">{item}</span>
                  </div>
                ))}
              </div>
            </div>
          </MagicCard>
        </div>

        {/* Right Card - QA mindset & Drive */}
        <div className="lg:col-span-8 flex">
          <MagicCard className="w-full h-full" themeColors={themeColors}>
            <div className="flex flex-col md:flex-row gap-6 h-full items-center">
              {/* QA “snippet” window */}
              <div className="w-full md:w-5/12 relative bg-[#09090b] rounded-xl p-4 font-mono text-[10px] md:text-xs border border-white/5 shadow-2xl self-stretch flex flex-col justify-center">
                <div className="flex gap-1.5 mb-4 absolute top-4 left-4">
                  <div className="w-2.5 h-2.5 rounded-full bg-[#ef4444]" />
                  <div className="w-2.5 h-2.5 rounded-full bg-[#eab308]" />
                  <div className="w-2.5 h-2.5 rounded-full bg-[#22c55e]" />
                </div>

                <div className="text-blue-300 space-y-1 mt-6">
                  <div>
                    <span className="text-blue-400">const</span> qa = {"{"}
                  </div>
                  <div className="pl-4">
                    role: <span className="text-green-400">"Consultant QA / Test"</span>,
                  </div>
                  <div className="pl-4">
                    focus: <span className="text-green-400">"E2E • API • Data • TNR"</span>,
                  </div>
                  <div className="pl-4">
                    approach: <span className="text-green-400">"Risk-based + Traceability"</span>,
                  </div>
                  <div className="pl-4">
                    toolset: <span className="text-green-400">"Squash • Jira • ADO • Postman"</span>,
                  </div>
                  <div className="pl-4">
                    deliverables: <span className="text-green-400">"Strategy • Test Plan • PV"</span>,
                  </div>
                  <div className="pl-4">
                    qualityGate: <span className="text-green-400">"Go/No-Go driven"</span>,
                  </div>
                  <div className="pl-4">
                    automate: <span className="text-green-400">"Cypress / Playwright (learning)"</span>,
                  </div>
                  <div>{"}"}</div>

                  <div className="text-gray-500 mt-3">
                    {"//"} Objectif : livrer vite <span className="text-blue-400">sans casser</span> 🧪
                  </div>
                </div>
              </div>

              {/* What Drives Me Text */}
              <div className="w-full md:w-7/12 flex flex-col justify-center p-2">
                <h3
                  className="text-3xl md:text-4xl font-bold mb-4"
                  style={{ color: themeColors.text }}
                >
                  Ce qui <span style={{ color: themeColors.primaryColor }}>me drive</span>
                </h3>

                <p
                  className="leading-relaxed text-sm md:text-base"
                  style={{ color: themeColors.summeryText }}
                >
                  J’adore transformer l’incertitude en confiance. Mon réflexe QA :
                  clarifier les exigences, sécuriser les parcours critiques,
                  fiabiliser la donnée et garder une traçabilité propre. Sur des
                  projets comme une migration{" "}
                  <span style={{ color: themeColors.primaryColor, fontWeight: 600 }}>
                    Dynamics 365
                  </span>{" "}
                  avec intégrations (ADF / fichiers / SFTP), je m’assure que les
                  interfaces, règles métier et non-régressions tiennent en
                  conditions réelles.
                </p>

                <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {[
                    { t: "End-to-End", d: "Scénarios robustes + couverture risques" },
                    { t: "API & Data", d: "Contrôles, contrats, cohérence des flux" },
                    { t: "Non-régression", d: "TNR efficace, priorisée, mesurable" },
                    { t: "Communication", d: "Bilan QA clair pour décision Go/No-Go" },
                  ].map((x, i) => (
                    <div
                      key={i}
                      className="rounded-xl p-4 border"
                      style={{
                        borderColor: `${themeColors.border}55`,
                        backgroundColor: `${themeColors.cardBg}66`,
                      }}
                    >
                      <div
                        className="font-bold text-sm"
                        style={{ color: themeColors.primaryColor }}
                      >
                        {x.t}
                      </div>
                      <div
                        className="text-xs mt-1"
                        style={{ color: themeColors.summeryText }}
                      >
                        {x.d}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </MagicCard>
        </div>
      </div>
    </section>
  );
};

const MagicCard = ({ children, className = "", themeColors }) => {
  return (
    <div className={`group relative rounded-3xl overflow-hidden ${className} p-[1px]`}>
      {/* Rotating Gradient Border */}
      <motion.div
        className="absolute inset-[-100%]"
        animate={{ rotate: 360 }}
        transition={{ repeat: Infinity, duration: 4, ease: "linear" }}
        style={{
          background: `conic-gradient(from 0deg, transparent 0%, transparent 20%, ${themeColors.primaryColor} 40%, #f97316 50%, #a855f7 60%, #0ea5e9 70%, transparent 80%, transparent 100%)`,
        }}
      />

      {/* Shadow layer */}
      <motion.div
        className="absolute inset-[-100%] opacity-0 group-hover:opacity-100 transition-opacity duration-500 blur-md"
        animate={{ rotate: 360 }}
        transition={{ repeat: Infinity, duration: 4, ease: "linear" }}
        style={{
          background: `conic-gradient(from 0deg, transparent 0%, transparent 20%, ${themeColors.primaryColor} 40%, #f97316 50%, #a855f7 60%, #0ea5e9 70%, transparent 80%, transparent 100%)`,
        }}
      />

      {/* Main Card Content */}
      <div className="relative h-full bg-[#111111] rounded-[23px] p-6 md:p-8 z-10 overflow-hidden flex flex-col justify-center border border-white/5">
        <div className="absolute inset-0 bg-white/[0.02] pointer-events-none" />
        <div className="absolute -top-20 -right-20 w-80 h-80 bg-blue-600/20 rounded-full blur-[80px] pointer-events-none" />

        <div className="relative z-20 w-full">{children}</div>
      </div>
    </div>
  );
};

export default PassionateDevSection;
