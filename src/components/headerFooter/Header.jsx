import React, { useEffect, useState, useRef } from "react";
import { FaBars, FaTimes, FaSun, FaMoon, FaPalette } from "react-icons/fa";
import { FiDownload } from "react-icons/fi";
import { useDispatch, useSelector } from "react-redux";
import { setDarkTheme, setLightTheme, setCustomTheme } from "../../reducers/themeReducer";
import { motion, AnimatePresence } from "framer-motion";

const Header = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeLink, setActiveLink] = useState("");
  const [showThemeMenu, setShowThemeMenu] = useState(false);
  const [showCustomThemeModal, setShowCustomThemeModal] = useState(false);
  const [customColors, setCustomColors] = useState({});

  const { themeColors, theme } = useSelector((state) => state.themeReducer);
  const dispatch = useDispatch();

  // ✅ Mets ton vrai fichier CV ici (dans /public)
  const resumeUrl = "/CV_Aomar_Boukersi.pdf";

  const navLinks = [
    { name: "About", href: "#about" },
    { name: "Skills", href: "#skills" },
    { name: "Projects", href: "#projects" },
    { name: "FAQs", href: "#faq" },
    { name: "Contact", href: "#contact" },
  ];

  const themeMenuRef = useRef(null);

  useEffect(() => {
    const handleScroll = () => {
      const sections = document.querySelectorAll("section[id]");
      const scrollPosition = window.scrollY + 120;

      sections.forEach((section) => {
        const top = section.offsetTop;
        const height = section.offsetHeight;
        const id = section.getAttribute("id");
        if (!id) return;

        if (scrollPosition >= top && scrollPosition < top + height) {
          setActiveLink(`#${id}`);
        }
      });
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileMenuOpen ? "hidden" : "auto";
    return () => (document.body.style.overflow = "auto");
  }, [mobileMenuOpen]);

  useEffect(() => {
    const onClickOutside = (e) => {
      if (!themeMenuRef.current) return;
      if (!themeMenuRef.current.contains(e.target)) setShowThemeMenu(false);
    };
    document.addEventListener("mousedown", onClickOutside);
    return () => document.removeEventListener("mousedown", onClickOutside);
  }, []);

  const handleApplyCustomTheme = () => {
    dispatch(
      setCustomTheme({
        ...themeColors,
        ...customColors,
      })
    );
    setShowCustomThemeModal(false);
  };

  const closeMobileMenu = () => setMobileMenuOpen(false);

  return (
    <>
      <motion.header
        initial={{ y: -100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.8, ease: "circOut" }}
        className="fixed top-5 left-1/2 -translate-x-1/2 z-50 w-[90%] md:w-fit max-w-5xl rounded-full border shadow-lg backdrop-blur-xl transition-colors duration-300"
        style={{
          backgroundColor: "rgba(10, 10, 10, 0.7)",
          borderColor: "rgba(255, 255, 255, 0.1)",
          boxShadow: `0 8px 32px 0 rgba(0, 0, 0, 0.37)`,
        }}
      >
        <div className="px-6 py-3 flex justify-between items-center gap-8">
          {/* Logo */}
          <a
            href="#"
            aria-label="Homepage"
            onClick={closeMobileMenu}
            className="text-xl sm:text-2xl font-bold hover:rotate-2 transition-transform duration-300 whitespace-nowrap"
            style={{ color: "white" }}
          >
            <span style={{ color: themeColors.primaryColor }}>{"{ "}</span>
            Aomar
            <span style={{ color: themeColors.primaryColor }}>{" }"}</span>
          </a>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-1 bg-white/5 px-4 py-1.5 rounded-full border border-white/5">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="relative px-4 py-1.5 rounded-full text-sm font-medium transition-all duration-300 group overflow-hidden hover:scale-105"
                style={{
                  color: activeLink === link.href ? "white" : "rgba(255,255,255,0.6)",
                  backgroundColor:
                    activeLink === link.href ? themeColors.primaryColor : "transparent",
                }}
              >
                <span
                  className="absolute inset-0 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300 -z-10"
                  style={{
                    background: `radial-gradient(circle at center, ${themeColors.primaryColor}40, transparent)`,
                    filter: "blur(8px)",
                  }}
                />
                <span
                  className="absolute bottom-1 left-1/2 -translate-x-1/2 h-[2px] w-0 group-hover:w-[60%] transition-all duration-300 rounded-full"
                  style={{
                    backgroundColor:
                      activeLink === link.href ? "transparent" : themeColors.primaryColor,
                  }}
                />
                <span className="relative z-10 group-hover:brightness-125 transition-all duration-300">
                  {link.name}
                </span>
              </a>
            ))}
          </nav>

          {/* Actions */}
          <div className="flex items-center gap-3">
            {/* CV (desktop) */}
            <a
              href={resumeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden lg:block"
            >
              <button
                className="flex items-center gap-2 px-5 py-2 rounded-full font-semibold text-sm text-white hover:shadow-lg transition-all duration-300 cursor-pointer hover:scale-105 active:scale-95"
                style={{
                  background: `linear-gradient(135deg, ${themeColors.primaryColor}, ${themeColors.secondary})`,
                }}
              >
                CV <FiDownload />
              </button>
            </a>

            {/* Theme selector */}
            <div className="relative" ref={themeMenuRef}>
              <button
                onClick={() => setShowThemeMenu((v) => !v)}
                className="p-2.5 rounded-full hover:bg-white/10 transition-colors duration-300 cursor-pointer flex items-center justify-center border border-white/5"
                style={{ color: "white" }}
                aria-label="Theme selector"
              >
                {theme === "dark" ? (
                  <FaSun size={16} />
                ) : theme === "custom" ? (
                  <FaPalette size={16} />
                ) : (
                  <FaMoon size={16} />
                )}
              </button>

              <AnimatePresence>
                {showThemeMenu && (
                  <motion.div
                    initial={{ opacity: 0, y: 10, scale: 0.95 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 10, scale: 0.95 }}
                    transition={{ duration: 0.2 }}
                    className="absolute right-0 mt-3 w-44 rounded-2xl shadow-xl z-50 overflow-hidden"
                    style={{
                      backgroundColor: "#1a1a1a",
                      border: `1px solid rgba(255,255,255,0.1)`,
                    }}
                  >
                    <div className="py-1">
                      {[
                        { id: "light", icon: FaSun, label: "Light" },
                        { id: "dark", icon: FaMoon, label: "Dark" },
                        { id: "custom", icon: FaPalette, label: "Custom" },
                      ].map((t) => (
                        <button
                          key={t.id}
                          onClick={() => {
                            if (t.id === "light") dispatch(setLightTheme());
                            if (t.id === "dark") dispatch(setDarkTheme());
                            if (t.id === "custom") {
                              setShowCustomThemeModal(true);
                              setCustomColors({ ...themeColors });
                            }
                            setShowThemeMenu(false);
                          }}
                          className="w-full text-left px-4 py-2.5 text-sm hover:bg-white/5 transition-colors flex items-center gap-2"
                          style={{
                            color: theme === t.id ? themeColors.primaryColor : "#a3a3a3",
                            backgroundColor:
                              theme === t.id ? "rgba(255,255,255,0.05)" : "transparent",
                          }}
                        >
                          <t.icon size={14} /> {t.label}
                        </button>
                      ))}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Mobile toggle */}
            <button
              onClick={() => setMobileMenuOpen((v) => !v)}
              className="md:hidden p-2.5 rounded-full transition-colors duration-300 cursor-pointer border border-white/5 hover:bg-white/10"
              style={{ color: "white" }}
              aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
            >
              {mobileMenuOpen ? <FaTimes size={18} /> : <FaBars size={18} />}
            </button>
          </div>
        </div>
      </motion.header>

      {/* Mobile menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            className="fixed inset-0 z-40 bg-black/95 backdrop-blur-xl md:hidden pt-32"
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
          >
            <div className="container mx-auto px-6 flex flex-col items-center gap-8">
              {navLinks.map((link, index) => (
                <motion.a
                  key={link.name}
                  href={link.href}
                  onClick={closeMobileMenu}
                  className="text-2xl font-medium transition-all duration-300 hover:scale-110 hover:brightness-125 relative group"
                  style={{
                    color: activeLink === link.href ? themeColors.primaryColor : "white",
                    textShadow:
                      activeLink === link.href
                        ? `0 0 20px ${themeColors.primaryColor}80`
                        : "none",
                  }}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.08 }}
                  whileHover={{ textShadow: `0 0 20px ${themeColors.primaryColor}` }}
                >
                  {link.name}
                </motion.a>
              ))}

              <motion.a
                href={resumeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-4"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.45 }}
                onClick={closeMobileMenu}
              >
                <button
                  className="flex items-center gap-2 px-8 py-3 rounded-full font-bold text-white hover:scale-105 transition-transform"
                  style={{
                    background: `linear-gradient(135deg, ${themeColors.primaryColor}, ${themeColors.secondary})`,
                  }}
                >
                  Télécharger le CV <FiDownload />
                </button>
              </motion.a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Custom theme modal */}
      <AnimatePresence>
        {showCustomThemeModal && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/80 backdrop-blur-sm flex items-center justify-center z-[100] p-4"
            onClick={() => setShowCustomThemeModal(false)}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="rounded-2xl p-6 w-full max-w-lg max-h-[90vh] overflow-y-auto relative"
              style={{
                backgroundColor: "#111",
                border: `1px solid ${themeColors.primaryColor}40`,
                boxShadow: `0 0 50px -10px ${themeColors.primaryColor}20`,
              }}
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex justify-between items-center mb-6">
                <h3 className="text-xl font-bold text-white flex items-center gap-2">
                  <FaPalette style={{ color: themeColors.primaryColor }} /> Theme Customizer
                </h3>
                <button
                  onClick={() => setShowCustomThemeModal(false)}
                  className="p-2 hover:bg-white/10 rounded-full text-gray-400 hover:text-white transition-colors"
                >
                  <FaTimes />
                </button>
              </div>

              <div className="space-y-6">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <ColorInput
                    label="Primary Color"
                    value={customColors.primaryColor}
                    onChange={(v) =>
                      setCustomColors({ ...customColors, primaryColor: v })
                    }
                  />
                  <ColorInput
                    label="Secondary Color"
                    value={customColors.secondary}
                    onChange={(v) => setCustomColors({ ...customColors, secondary: v })}
                  />
                  <ColorInput
                    label="Page Background"
                    value={customColors.bg}
                    onChange={(v) => setCustomColors({ ...customColors, bg: v })}
                  />
                  <ColorInput
                    label="Card Background"
                    value={customColors.cardBg}
                    onChange={(v) =>
                      setCustomColors({ ...customColors, cardBg: v })
                    }
                  />
                </div>

                <div className="flex justify-end gap-3 pt-4 border-t border-white/10">
                  <button
                    onClick={() => setShowCustomThemeModal(false)}
                    className="px-4 py-2 rounded-lg text-sm font-medium text-gray-400 hover:text-white hover:bg-white/5 transition-colors"
                  >
                    Cancel
                  </button>
                  <button
                    onClick={handleApplyCustomTheme}
                    className="px-6 py-2 rounded-lg text-sm font-bold text-white shadow-lg active:scale-95 transition-all"
                    style={{ backgroundColor: themeColors.primaryColor }}
                  >
                    Apply
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default Header;

const ColorInput = ({ label, value, onChange }) => (
  <div className="space-y-1.5">
    <label className="text-xs font-medium text-gray-400 block ml-1">{label}</label>
    <div className="flex items-center gap-2 bg-white/5 p-1.5 rounded-lg border border-white/5 focus-within:border-white/20 transition-colors">
      <div className="relative w-8 h-8 flex-shrink-0">
        <input
          type="color"
          value={value || "#000000"}
          onChange={(e) => onChange(e.target.value)}
          className="w-full h-full opacity-0 absolute inset-0 cursor-pointer z-10"
        />
        <div
          className="w-full h-full rounded-md border border-white/10 shadow-sm"
          style={{ backgroundColor: value || "#000000" }}
        />
      </div>
      <input
        type="text"
        value={value || ""}
        onChange={(e) => onChange(e.target.value)}
        className="bg-transparent text-sm text-white w-full focus:outline-none font-mono"
        placeholder="#RRGGBB"
      />
    </div>
  </div>
);
