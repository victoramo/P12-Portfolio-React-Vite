import React, { memo, useMemo, useState } from "react";
import { useSelector } from "react-redux";
import { motion } from "framer-motion";
import slide from "../../data/myInfo.json";
import useWindowSize from "../../hooks/useWindowSize";

/**
 * ✅ IMPORTANT
 * Mets tes logos ici : /public/skills-logos/
 * Et appelle-les via : /skills-logos/xxx.webp
 */
const LOGO = (file) => `/skills-logos/${file}`;

// ✅ Sélection (tu peux en ajouter/retirer)
// Large ring = outils “forts” (plus visibles)
// Small ring = le reste
const LARGE_RING = [
  { name: "React", file: "react.webp" },
  { name: "JavaScript", file: "javascript.webp" },
  { name: "Cypress", file: "cypress.webp" },
  { name: "Postman", file: "postman.webp" },
  { name: "Swagger", file: "swagger.webp" },
  { name: "Jira", file: "jira.webp" },
  { name: "Git", file: "git-icon.webp" },
  { name: "GitHub", file: "github-icon.webp" },
  { name: "Docker", file: "docker.webp" },
  { name: "REST API", file: "api-rest.webp" },
];

const SMALL_RING = [
  { name: "HTML5", file: "html-5.webp" },
  { name: "CSS3", file: "css-3.webp" },
  { name: "Node.js", file: "nodejs.webp" },
  { name: "npm", file: "npm.webp" },
  { name: "Trello", file: "trello.webp" },
  { name: "Notion", file: "notion.webp" },
  { name: "Slack", file: "slack.webp" },
  { name: "Lighthouse", file: "lighthouse.webp" },
  { name: "WAVE", file: "wave.webp" },
  { name: "VS Code", file: "visual-studio-code.webp" },
  { name: "WordPress", file: "wordpress.webp" },
  { name: "Figma", file: "figma.webp" },
];

function ScrollingImages() {
  const { themeColors, theme } = useSelector((state) => state.themeReducer);
  const [isProfileHovered, setIsProfileHovered] = useState(false);
  const [hoveredIcon, setHoveredIcon] = useState(null);
  const windowSize = useWindowSize();

  const getContainerSize = () => {
    if (!windowSize.width) return 300;
    if (windowSize.width >= 1280) return 500;
    if (windowSize.width >= 1024) return 450;
    if (windowSize.width >= 768) return 400;
    if (windowSize.width >= 640) return 350;
    return Math.min(300, windowSize.width - 40);
  };

  const containerSize = getContainerSize();
  const center = containerSize / 2;

  const smallRadius = containerSize * 0.33;
  const largeRadius = containerSize * 0.5;

  const smallIconSize = containerSize * 0.085;
  const largeIconSize = containerSize * 0.13;

  // ✅ angles calculés automatiquement (pas besoin d'angle dans ton JSON)
  const largeIcons = useMemo(() => {
    const n = LARGE_RING.length;
    return LARGE_RING.map((icon, i) => ({
      ...icon,
      angle: (360 / n) * i,
      src: LOGO(icon.file),
      id: `large-${i}`,
    }));
  }, []);

  const smallIcons = useMemo(() => {
    const n = SMALL_RING.length;
    return SMALL_RING.map((icon, i) => ({
      ...icon,
      angle: (360 / n) * i,
      src: LOGO(icon.file),
      id: `small-${i}`,
    }));
  }, []);

  /**
   * ✅ Anneau qui tourne (orbit)
   * - Le parent tourne => les icônes orbitent
   * - Le child contre-tourne => les icônes restent “droites”
   */
  const OrbitRing = ({
    icons,
    radius,
    iconSize,
    duration = 12,
    direction = 1, // 1 = clockwise, -1 = reverse
    zIndex = 20,
  }) => {
    const rotateTo = direction === 1 ? 360 : -360;
    const counterRotateTo = -rotateTo;

    return (
      <motion.div
        className="absolute inset-0"
        style={{ zIndex }}
        animate={{ rotate: rotateTo }}
        transition={{ duration, ease: "linear", repeat: Infinity }}
      >
        {icons.map((icon) => {
          const isIconHovered = hoveredIcon === icon.id;

          return (
            <div
              key={icon.id}
              style={{
                position: "absolute",
                left: "50%",
                top: "50%",
                width: iconSize,
                height: iconSize,
                transform: `translate(-50%, -50%) rotate(${icon.angle}deg) translateX(${radius}px) rotate(-${icon.angle}deg)`,
                cursor: "pointer",
              }}
              onMouseEnter={() => setHoveredIcon(icon.id)}
              onMouseLeave={() => setHoveredIcon(null)}
            >
              <motion.div
                style={{ width: "100%", height: "100%", position: "relative" }}
                animate={{ rotate: counterRotateTo }}
                transition={{ duration, ease: "linear", repeat: Infinity }}
              >
                <img
                  alt={icon.name}
                  src={icon.src}
                  draggable={false}
                  loading="lazy"
                  decoding="async"
                  style={{
                    width: "100%",
                    height: "100%",
                    objectFit: "contain",
                    filter: theme === "dark" ? "brightness(0.95)" : "none",
                    transition: "transform 0.25s ease",
                    transform: isIconHovered ? "scale(1.08)" : "scale(1)",
                  }}
                  onError={(e) => {
                    // Si un fichier est mal nommé, on évite de casser la page
                    e.currentTarget.style.opacity = "0.25";
                  }}
                />

                {/* Tooltip */}
                {isIconHovered && (
                  <div
                    className="tech-tooltip"
                    style={{
                      position: "absolute",
                      top: "-44px",
                      left: "50%",
                      transform: "translateX(-50%)",
                      backgroundColor: themeColors.primaryColor,
                      color: "#fff",
                      padding: "6px 10px",
                      borderRadius: "10px",
                      fontSize: "12px",
                      fontWeight: 700,
                      whiteSpace: "nowrap",
                      zIndex: 999,
                      boxShadow: `0 8px 20px ${themeColors.primaryColor}40`,
                      pointerEvents: "none",
                    }}
                  >
                    {icon.name}
                    <div
                      className="tech-tooltip-arrow"
                      style={{
                        position: "absolute",
                        top: "100%",
                        left: "50%",
                        transform: "translateX(-50%)",
                        width: 0,
                        height: 0,
                        borderLeft: "6px solid transparent",
                        borderRight: "6px solid transparent",
                        borderTop: `6px solid ${themeColors.primaryColor}`,
                      }}
                    />
                  </div>
                )}
              </motion.div>
            </div>
          );
        })}
      </motion.div>
    );
  };

  return (
    <div className="scrolling-images-container">
      <div
        className="relative mx-auto"
        style={{
          width: `${containerSize}px`,
          height: `${containerSize}px`,
          minWidth: "280px",
          minHeight: "280px",
        }}
      >
        {/* Background circles (rotation) */}
        <div className="absolute inset-0 pointer-events-none">
          <motion.div
            className="absolute inset-0 flex items-center justify-center"
            animate={{ rotate: 360 }}
            transition={{ duration: 20, ease: "linear", repeat: Infinity }}
          >
            <svg width={containerSize} height={containerSize} className="overflow-visible">
              <circle
                cx={center}
                cy={center}
                r={smallRadius}
                stroke={themeColors.primaryColor}
                strokeWidth="2"
                strokeDasharray="5 5"
                fill="none"
                style={{
                  filter: `drop-shadow(0 0 6px ${themeColors.primaryColor})`,
                  opacity: 0.6,
                }}
              />
            </svg>
          </motion.div>

          <motion.div
            className="absolute inset-0 flex items-center justify-center"
            animate={{ rotate: -360 }}
            transition={{ duration: 25, ease: "linear", repeat: Infinity }}
          >
            <svg width={containerSize} height={containerSize} className="overflow-visible">
              <circle
                cx={center}
                cy={center}
                r={largeRadius}
                stroke={themeColors.primaryColor}
                strokeWidth="3"
                strokeDasharray="10 10"
                fill="none"
                style={{
                  filter: `drop-shadow(0 0 8px ${themeColors.primaryColor})`,
                  opacity: 0.5,
                }}
              />
            </svg>
          </motion.div>
        </div>

        {/* ✅ Small orbit ring */}
        <OrbitRing
          icons={smallIcons}
          radius={smallRadius}
          iconSize={smallIconSize}
          duration={10}
          direction={-1}
          zIndex={15}
        />

        {/* Main profile image */}
        <div
          className="relative z-10 rounded-full overflow-hidden"
          style={{
            width: "100%",
            height: "100%",
            position: "absolute",
            borderRadius: "50%",
            top: "50%",
            left: "50%",
            transform: "translate(-50%, -50%)",
          }}
          onMouseEnter={() => setIsProfileHovered(true)}
          onMouseLeave={() => setIsProfileHovered(false)}
        >
          {/* Tooltip profile */}
          {isProfileHovered && (
            <div
              className="absolute top-1/2 md:top-2/3 left-1/2 -translate-x-1/2 -translate-y-1/2 z-[999] px-2 md:px-6 py-5 rounded-2xl transition-all duration-300"
              style={{
                background: `${themeColors.cardBg}CC`,
                color: themeColors.text,
                border: `1px solid ${themeColors.border}`,
                boxShadow: `0 12px 30px -8px rgba(0, 0, 0, ${theme === "dark" ? "0.45" : "0.15"})`,
                maxWidth: "340px",
                minWidth: "220px",
                textAlign: "center",
                fontWeight: "500",
                backdropFilter: "blur(14px)",
                WebkitBackdropFilter: "blur(14px)",
                transformOrigin: "center bottom",
              }}
            >
              <div
                className="absolute -top-2 left-1/2 -translate-x-1/2 w-4 h-4"
                style={{
                  background: `${themeColors.cardBg}CC`,
                  borderTop: `1px solid ${themeColors.border}`,
                  borderLeft: `1px solid ${themeColors.border}`,
                  transform: "rotate(45deg)",
                  boxShadow: `-3px -3px 10px rgba(0,0,0,0.05)`,
                }}
              />

              <div className="flex flex-col items-center gap-2">
                <div
                  className="inline-flex items-center justify-center w-14 h-14 rounded-full text-2xl shadow-lg"
                  style={{
                    background: `linear-gradient(135deg, ${themeColors.primaryColor}, ${themeColors.secondary})`,
                    color: theme === "dark" ? themeColors.text : "#fff",
                    boxShadow: `0 4px 8px rgba(0,0,0,0.25)`,
                  }}
                >
                  🧪
                </div>

                <p className="text-base leading-snug tracking-tight" style={{ color: themeColors.text }}>
                  Salut, je suis{" "}
                  <span className="font-bold" style={{ color: themeColors.primaryColor }}>
                    Aomar Boukersi
                  </span>{" "}
                  — Consultant QA / Test.
                </p>

                <p className="text-sm leading-relaxed" style={{ color: themeColors.summeryText }}>
                  Qualité end-to-end • API • Data • Non-régression • Automation
                </p>
              </div>
            </div>
          )}

          {/* Image */}
          <div className="w-full h-full relative">
            <img
              alt="Aomar Boukersi — Consultant QA / Test"
              src={slide.image}
              draggable={false}
              loading="eager"
              decoding="async"
              className="absolute top-[58%] left-1/2 transform -translate-x-1/2 -translate-y-1/2"
              style={{
                height: `${containerSize * 1.1}px`,
                width: "auto",
                maxWidth: "none",
              }}
            />
          </div>
        </div>

        {/* ✅ Large orbit ring */}
        <OrbitRing
          icons={largeIcons}
          radius={largeRadius}
          iconSize={largeIconSize}
          duration={14}
          direction={1}
          zIndex={25}
        />
      </div>
    </div>
  );
}

export default memo(ScrollingImages);
