import React, { useMemo, useState } from "react";
import { useSelector } from "react-redux";
import { motion } from "framer-motion";
import ProjectCard from "./ProjectCard";

// ✅ Projets OpenClassrooms (ordre = portfolio.json de ta collègue)
const projects = [
  {
    title: "Riding Cities",
    subtitle: "P2 • Intégration HTML/CSS à partir de Figma",
    description:
      "Intégration responsive d’une section web : structure HTML sémantique, CSS, interactions simples et bonnes pratiques a11y.",
    tags: ["HTML", "CSS", "Figma", "Responsive", "a11y"],
    image: "/Project/Riding-Cities.png", // ⚠️ si ton fichier a bien un espace avant .png
    liveDemo: null,
    githubRepo: null,
    projectColor: "#22C55E",
  },
  {
    title: "Booki",
    subtitle: "P3 • Page d’accueil agence de voyage",
    description:
      "Intégration fidèle à la maquette Figma avec mise en page responsive, accessibilité et compatibilité multi-écrans.",
    tags: ["HTML", "CSS", "Responsive", "Accessibilité"],
    image: "/Project/BOOKI.png",
    liveDemo: null,
    githubRepo: null,
    projectColor: "#60A5FA",
  },
  {
    title: "JSE Avocats",
    subtitle: "P4 • Campagne de tests fonctionnels",
    description:
      "Exécution de cas de test d’un cahier de recette + exploratoire, suivi des résultats OK/KO et description d’anomalies.",
    tags: ["Recette", "Tests fonctionnels", "Exploratoire", "Reporting"],
    image: "/Project/JSE-AVOCAT.png",
    liveDemo: null,
    githubRepo: null,
    projectColor: "#A78BFA",
  },
  {
    title: "724events",
    subtitle: "P5 • Campagne de tests exploratoires",
    description:
      "Conception/exécution de tests exploratoires, suivi des anomalies (Jira) et rédaction d’un bilan de campagne.",
    tags: ["Exploratoire", "Jira", "Bilan QA", "Traçabilité"],
    image: "/Project/724events.png",
    liveDemo: null,
    githubRepo: null,
    projectColor: "#F97316",
  },
  {
    title: "Print it",
    subtitle: "P6 • Carrousel JavaScript",
    description:
      "Développement d’un carrousel interactif en JavaScript natif : DOM, événements, navigation, accessibilité.",
    tags: ["JavaScript", "DOM", "Events", "UI"],
    image: "/Project/Print-it.png",
    liveDemo: null,
    githubRepo: null,
    projectColor: "#EAB308",
  },
  {
    title: "Sophie Bluel",
    subtitle: "P7 • Site dynamique + modale admin",
    description:
      "Ajout de fonctionnalités interactives : galerie filtrable, modale admin, appels API, gestion des événements.",
    tags: ["JavaScript", "API", "Modale", "Auth", "DOM"],
    image: "/Project/Sophie-Bluel.png",
    liveDemo: null,
    githubRepo: null,
    projectColor: "#0EA5E9",
  },
  {
    title: "Kasa",
    subtitle: "P8 • Application React",
    description:
      "Application de location immobilière avec React : composants réutilisables, routing, animations et structuration front.",
    tags: ["React", "Router", "Components", "CSS Animations"],
    image: "/Project/Kasa.png",
    liveDemo: null,
    githubRepo: null,
    projectColor: "#10B981",
  },
  {
    title: "Menu Maker by Qwenta",
    subtitle: "P9 • Gestion de projet Agile",
    description:
      "Cadrage et pilotage du projet : spécifications, Kanban, priorisation, suivi et organisation end-to-end.",
    tags: ["Agile", "Kanban", "Spécifications", "Gestion projet"],
    image: "/Project/Menu-Maker-by-Qwenta.png",
    liveDemo: null,
    githubRepo: null,
    projectColor: "#FB7185",
  },
  {
    title: "Eco Bliss Bath",
    subtitle: "P10 • Automatisation Cypress",
    description:
      "Mise en œuvre de tests automatisés (fonctionnels, API, sécurité) et production de rapports exploitables.",
    tags: ["Cypress", "API", "Sécurité", "Automatisation", "QA"],
    image: "/Project/Eco-Bliss-Bath.webp",
    liveDemo: null,
    githubRepo: null,
    projectColor: "#8B5CF6",
  },
  {
    title: "Tomsen by PayForge",
    subtitle: "P11 • Stratégie de test & plan de test",
    description:
      "Revue exigences, clarifications, stratégie de test, critères d’entrée/sortie, plan de test et non-régression.",
    tags: ["Stratégie", "Plan de test", "Go/No-Go", "TNR", "Exigences"],
    image: "/Project/Tomsen-by-PayForge.png",
    liveDemo: null,
    githubRepo: null,
    projectColor: "#F59E0B",
  },
];

const Projects = () => {
  const { themeColors } = useSelector((state) => state.themeReducer);
  const [hoveredProject, setHoveredProject] = useState(null);

  // ✅ évite de régénérer des valeurs random à chaque render (perf + freeze)
  const bubbles = useMemo(() => {
    return projects.map((p, i) => {
      const size = Math.random() * 280 + 120;
      const left = Math.random() * 100;
      const top = Math.random() * 100;
      const dx = Math.random() * 120 - 60;
      const dy = Math.random() * 120 - 60;
      const duration = Math.random() * 30 + 20;
      return { key: `${p.title}-${i}`, color: p.projectColor, size, left, top, dx, dy, duration };
    });
  }, []);

  return (
    <section
      id="projects"
      className="relative py-20 overflow-hidden"
      style={{ backgroundColor: themeColors.bg }}
    >
      {/* Background bubbles */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {bubbles.map((b) => (
          <motion.div
            key={b.key}
            className="absolute rounded-full opacity-10"
            style={{
              backgroundColor: b.color,
              width: `${b.size}px`,
              height: `${b.size}px`,
              left: `${b.left}%`,
              top: `${b.top}%`,
              filter: "blur(60px)",
            }}
            animate={{ x: [0, b.dx], y: [0, b.dy] }}
            transition={{
              duration: b.duration,
              repeat: Infinity,
              repeatType: "reverse",
              ease: "easeInOut",
            }}
          />
        ))}
      </div>

      <div className="max-w-screen-xl mx-auto px-4 relative z-10">
        {/* Header */}
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true, margin: "-50px" }}
        >
          <motion.h2
            className="text-4xl md:text-5xl font-bold inline-block px-6 py-2 relative z-10"
            style={{ color: themeColors.primaryColor, backgroundColor: themeColors.bg }}
            whileHover={{ scale: 1.02 }}
          >
            <span className="relative z-10">Projets OpenClassrooms</span>
            <motion.span
              className="absolute bottom-0 left-0 right-0 h-1 mx-auto"
              style={{ backgroundColor: themeColors.primaryColor }}
              initial={{ scaleX: 0 }}
              whileInView={{ scaleX: 1 }}
              transition={{ delay: 0.2, duration: 0.6 }}
            />
          </motion.h2>
        </motion.div>

        {/* Vertical timeline line */}
        <div
          className="w-0.5 hidden sm:block absolute top-0 bottom-0 left-1/2 -translate-x-1/2"
          style={{ backgroundColor: themeColors.primaryColor }}
        />

        {/* Projects */}
        <div className="space-y-24 sm:space-y-32">
          {projects.map((project, index) => (
            <ProjectCard
              key={`${project.title}-${index}`}
              project={project}
              index={index}
              isHovered={hoveredProject === index}
              setHoveredProject={setHoveredProject}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
