import React, { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useSelector } from "react-redux";

import { FaGithub, FaLinkedin, FaInstagram, FaWhatsapp, FaTimes, FaUserPlus } from "react-icons/fa";
import { FaXTwitter } from "react-icons/fa6";

const StickySocials = () => {
  const { themeColors } = useSelector((state) => state.themeReducer);

  const [isOpen, setIsOpen] = useState(false);
  const [activeTooltip, setActiveTooltip] = useState(null);
  const [showPopup, setShowPopup] = useState(false);
  const [popupSocial, setPopupSocial] = useState(null);

  // ✅ Tes liens
  const socialLinks = [
    {
      icon: FaWhatsapp,
      name: "WhatsApp",
      color: "#25D366",
      url: "https://wa.me/213550669937",
    },
    {
      icon: FaLinkedin,
      name: "LinkedIn",
      color: "#0A66C2",
      url: "https://www.linkedin.com/in/ramo-b-8321a1284/",
    },
    {
      icon: FaGithub,
      name: "GitHub",
      color: themeColors.text,
      url: "https://github.com/victoramo",
    },
    {
      icon: FaInstagram,
      name: "Instagram",
      color: "#E1306C",
      url: "https://www.instagram.com/boukersi.ramo?igsh=MW5oNXg4ZjZmOGo3NA==",
    },
    {
      icon: FaXTwitter,
      name: "X",
      color: themeColors.text,
      url: "https://x.com/aomar_boukersi",
    },
  ];

  const toggleMenu = () => {
    setIsOpen((prev) => !prev);
    setActiveTooltip(null);
  };

  const safeOpen = (url) => {
    if (!url) return;
    window.open(url, "_blank", "noopener,noreferrer");
  };

  const handleSocialClick = (social) => {
    if (social.url) {
      safeOpen(social.url);
      setIsOpen(false);
      return;
    }
    setPopupSocial(social);
    setShowPopup(true);
  };

  const closePopup = () => {
    setShowPopup(false);
    setPopupSocial(null);
  };

  useEffect(() => {
    document.body.style.overflow = isOpen || showPopup ? "hidden" : "auto";
    return () => {
      document.body.style.overflow = "auto";
    };
  }, [isOpen, showPopup]);

  return (
    <>
      {/* Overlay menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.35 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black z-40"
            onClick={toggleMenu}
          />
        )}
      </AnimatePresence>

      {/* Popup Modal (si un réseau n'a pas d'URL) */}
      <AnimatePresence>
        {showPopup && popupSocial && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.55 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-black z-50"
              onClick={closePopup}
            />

            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              transition={{ type: "spring", stiffness: 300, damping: 25 }}
              className="fixed inset-0 flex items-center justify-center z-50 p-4"
              onClick={closePopup}
            >
              <div
                className="relative max-w-md w-full rounded-2xl p-6 shadow-2xl"
                style={{
                  backgroundColor: themeColors.cardBg,
                  border: `1px solid ${themeColors.border}`,
                }}
                onClick={(e) => e.stopPropagation()}
              >
                <button
                  onClick={closePopup}
                  className="absolute top-4 right-4 p-2 rounded-full"
                  style={{ color: themeColors.text }}
                  aria-label="Close"
                >
                  <FaTimes size={18} />
                </button>

                {(() => {
                  const PopupIcon = popupSocial.icon;
                  return (
                    <div className="text-center">
                      <div
                        className="mx-auto flex items-center justify-center w-16 h-16 rounded-full mb-4"
                        style={{ backgroundColor: popupSocial.color }}
                      >
                        <PopupIcon size={26} className="text-white" />
                      </div>

                      <h3 className="text-xl font-bold mb-2" style={{ color: themeColors.primaryColor }}>
                        Tu peux me joindre ici :
                      </h3>

                      <p className="mb-4" style={{ color: themeColors.text }}>
                        Je ne suis pas actif sur {popupSocial.name}, mais tu peux me contacter via :
                      </p>

                      <div className="flex flex-wrap justify-center gap-3 mt-5">
                        {socialLinks
                          .filter((s) => s.url)
                          .map((social) => {
                            const Icon = social.icon;
                            return (
                              <motion.button
                                key={social.name}
                                className="w-12 h-12 rounded-full flex items-center justify-center shadow-md"
                                style={{
                                  backgroundColor: social.color,
                                  border: `2px solid ${themeColors.border}`,
                                }}
                                whileHover={{ scale: 1.08 }}
                                whileTap={{ scale: 0.95 }}
                                onClick={() => {
                                  safeOpen(social.url);
                                  closePopup();
                                }}
                                aria-label={social.name}
                              >
                                <Icon size={20} className="text-white" />
                              </motion.button>
                            );
                          })}
                      </div>
                    </div>
                  );
                })()}
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>

      {/* Floating button */}
      <div className="fixed bottom-7 right-6 z-50">
        {/* Social icons list */}
        <AnimatePresence>
          {isOpen && (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 10 }}
              className="absolute bottom-full right-0 mb-4 flex flex-col items-end space-y-2"
            >
              {socialLinks.map((social, index) => {
                const Icon = social.icon;

                return (
                  <motion.div
                    key={social.name}
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: 20 }}
                    transition={{
                      type: "spring",
                      stiffness: 300,
                      damping: 20,
                      delay: index * 0.05,
                    }}
                    className="relative"
                    onMouseEnter={() => setActiveTooltip(social.name)}
                    onMouseLeave={() => setActiveTooltip(null)}
                  >
                    <motion.button
                      className="w-12 h-12 rounded-full flex items-center justify-center shadow-lg text-white"
                      style={{
                        backgroundColor: social.color,
                        border: `2px solid ${themeColors.border}`,
                      }}
                      whileHover={{ scale: 1.08 }}
                      whileTap={{ scale: 0.95 }}
                      onClick={() => handleSocialClick(social)}
                      aria-label={social.name}
                      title={social.name}
                    >
                      <Icon size={22} />
                    </motion.button>

                    {/* Tooltip */}
                    <AnimatePresence>
                      {activeTooltip === social.name && (
                        <motion.div
                          initial={{ opacity: 0, x: 6 }}
                          animate={{ opacity: 1, x: 0 }}
                          exit={{ opacity: 0, x: 6 }}
                          className="absolute right-full top-1/2 -translate-y-1/2 mr-2 px-3 py-1 rounded-md text-xs font-medium whitespace-nowrap"
                          style={{
                            backgroundColor: themeColors.cardBg,
                            color: themeColors.text,
                            border: `1px solid ${themeColors.borderLight}`,
                            boxShadow: `0 6px 18px ${themeColors.shadow}`,
                          }}
                        >
                          {social.name}
                          <div
                            className="absolute left-full top-1/2 -translate-y-1/2 w-2 h-2 rotate-45"
                            style={{
                              backgroundColor: themeColors.cardBg,
                              borderRight: `1px solid ${themeColors.borderLight}`,
                              borderTop: `1px solid ${themeColors.borderLight}`,
                            }}
                          />
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </motion.div>
                );
              })}
            </motion.div>
          )}
        </AnimatePresence>

        {/* Main toggle */}
        <div className="relative z-50 group">
          <AnimatePresence>
            {!isOpen && activeTooltip === "connect" && (
              <motion.div
                initial={{ opacity: 0, x: 18 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 18 }}
                transition={{ type: "spring", stiffness: 300, damping: 18 }}
                className="absolute right-full top-1/2 -translate-y-1/2 mr-4 max-w-[180px]"
              >
                <div
                  className="relative px-4 py-2 rounded-2xl text-sm font-medium shadow-md"
                  style={{
                    backgroundColor: themeColors.cardBg,
                    color: themeColors.primaryColor,
                    border: `1px solid ${themeColors.borderLight}`,
                    boxShadow: `0 4px 12px ${themeColors.shadow}`,
                  }}
                >
                  On se connecte ?
                  <div
                    className="absolute -right-2 top-1/2 -translate-y-1/2 w-3 h-3 rotate-45"
                    style={{
                      backgroundColor: themeColors.cardBg,
                      borderBottom: `1px solid ${themeColors.borderLight}`,
                      borderRight: `1px solid ${themeColors.borderLight}`,
                    }}
                  />
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          <motion.button
            className="w-14 h-14 rounded-full flex items-center justify-center shadow-xl cursor-pointer"
            style={{
              backgroundColor: isOpen ? themeColors.cardSecondary : themeColors.primaryColor,
              color: themeColors.text,
              transition: "all 0.3s ease-in-out",
            }}
            onClick={toggleMenu}
            onMouseEnter={() => setActiveTooltip("connect")}
            onMouseLeave={() => setActiveTooltip(null)}
            whileHover={{ scale: 1.08 }}
            whileTap={{ scale: 0.95 }}
            aria-label={isOpen ? "Close connect menu" : "Open connect menu"}
            title={isOpen ? "Close" : "Connect"}
          >
            <motion.div animate={{ rotate: isOpen ? 180 : 0 }} transition={{ duration: 0.3 }}>
              {isOpen ? <FaTimes size={20} /> : <FaUserPlus size={20} className="fill-white" />}
            </motion.div>
          </motion.button>
        </div>
      </div>
    </>
  );
};

export default StickySocials;
