import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useSelector } from "react-redux";
import { FaPaperPlane, FaCheck, FaTimes } from "react-icons/fa";

function Form({ itemVariants }) {
  const { themeColors } = useSelector((state) => state.themeReducer);

  const [status, setStatus] = useState(null); // null | "success" | "error"
  const [result, setResult] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const STATUS_CONFIG = {
    success: {
      icon: <FaCheck />,
      title: "Message envoyé ✅",
      message: "Merci ! Je te réponds dès que possible.",
      color: "#10B981",
      bgColor: "rgba(16, 185, 129, 0.12)",
      borderColor: "rgba(16, 185, 129, 0.25)",
    },
    error: {
      icon: <FaTimes />,
      title: "Envoi impossible ❌",
      message: result || "Une erreur est survenue. Réessaie dans quelques instants.",
      color: "#EF4444",
      bgColor: "rgba(239, 68, 68, 0.12)",
      borderColor: "rgba(239, 68, 68, 0.25)",
    },
  };

  const inputBaseStyle = {
    backgroundColor: "rgba(255, 255, 255, 0.03)",
    borderColor: "rgba(255, 255, 255, 0.06)",
    color: themeColors.text,
    boxShadow: "inset 0 2px 4px rgba(0,0,0,0.15)",
  };

  const applyFocusStyle = (el) => {
    el.style.borderColor = `${themeColors.primaryColor}80`;
    el.style.backgroundColor = `${themeColors.primaryColor}08`;
    el.style.boxShadow = `0 0 0 3px ${themeColors.primaryColor}18, inset 0 2px 4px rgba(0,0,0,0.15)`;
  };

  const resetFocusStyle = (el) => {
    el.style.borderColor = "rgba(255, 255, 255, 0.06)";
    el.style.backgroundColor = "rgba(255, 255, 255, 0.03)";
    el.style.boxShadow = "inset 0 2px 4px rgba(0,0,0,0.15)";
  };

  const onSubmit = async (event) => {
    event.preventDefault();

    if (isSubmitting) return;

    setIsSubmitting(true);
    setStatus(null);
    setResult("");

    const formEl = event.currentTarget;
    const formData = new FormData(formEl);

    // Honeypot anti-spam (doit rester vide)
    const botcheck = formData.get("botcheck");
    if (botcheck) {
      setResult("Spam détecté.");
      setStatus("error");
      setIsSubmitting(false);
      return;
    }

    // ✅ Web3Forms (clé)
    formData.append("access_key", "525e2fa8-0a1d-4bae-8395-f92944a25b9e");

    // Champs recommandés
    const name = String(formData.get("name") || "Visiteur");
    const email = String(formData.get("email") || "");
    const subject = String(formData.get("subject") || "Nouveau message portfolio");

    formData.set("from_name", name);
    formData.set("replyto", email);
    formData.set("subject", `[Portfolio] ${subject}`);
    formData.set("page_url", typeof window !== "undefined" ? window.location.href : "");

    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        body: formData,
        headers: {
          Accept: "application/json",
        },
      });

      const data = await response.json().catch(() => null);

      if (!response.ok || !data) {
        setResult("Réponse invalide du service. Réessaie plus tard.");
        setStatus("error");
        return;
      }

      if (data.success) {
        setStatus("success");
        setResult("");
        formEl.reset();
      } else {
        setResult(data.message || "Erreur Web3Forms.");
        setStatus("error");
      }
    } catch (err) {
      console.error("Web3Forms submit error:", err);
      setResult("Erreur réseau. Vérifie ta connexion puis réessaie.");
      setStatus("error");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <motion.div
      className="rounded-3xl p-8 md:p-10 relative overflow-hidden backdrop-blur-xl transition-all duration-300 group"
      style={{
        backgroundColor: "rgba(255, 255, 255, 0.03)",
        border: "1px solid rgba(255, 255, 255, 0.06)",
        boxShadow: "0 8px 32px rgba(0, 0, 0, 0.22)",
      }}
      variants={itemVariants}
      whileHover={{
        boxShadow: `0 20px 40px -10px ${themeColors.primaryColor}15`,
        borderColor: `${themeColors.primaryColor}30`,
      }}
    >
      {/* glow */}
      <div
        className="absolute top-0 right-0 -mr-20 -mt-20 w-64 h-64 rounded-full blur-3xl opacity-10 pointer-events-none transition-opacity duration-500 group-hover:opacity-20"
        style={{ backgroundColor: themeColors.primaryColor }}
      />

      <div className="relative z-10">
        <h3 className="text-2xl font-bold mb-2 flex items-center gap-3" style={{ color: "white" }}>
          Envoyer un message
          <span className="h-px flex-1 bg-gradient-to-r from-white/10 to-transparent" />
        </h3>

        <p className="text-sm mb-8 opacity-70" style={{ color: "white" }}>
          Une mission QA / automatisation ? Une question ? Discutons-en.
        </p>

        {/* Status */}
        <AnimatePresence>
          {status && (
            <motion.div
              key={status}
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="p-4 mb-6 rounded-xl border flex items-start gap-3"
              style={{
                backgroundColor: STATUS_CONFIG[status].bgColor,
                borderColor: STATUS_CONFIG[status].borderColor,
              }}
            >
              <div
                className="p-2 rounded-full mt-0.5 shrink-0"
                style={{
                  backgroundColor: `${STATUS_CONFIG[status].color}20`,
                  color: STATUS_CONFIG[status].color,
                }}
              >
                {STATUS_CONFIG[status].icon}
              </div>
              <div>
                <h4 className="font-bold text-sm" style={{ color: STATUS_CONFIG[status].color }}>
                  {STATUS_CONFIG[status].title}
                </h4>
                <p className="text-sm opacity-90" style={{ color: themeColors.text }}>
                  {STATUS_CONFIG[status].message}
                </p>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        <form onSubmit={onSubmit} className="space-y-5" noValidate>
          {/* Honeypot (doit rester vide) */}
          <input type="text" name="botcheck" className="hidden" tabIndex="-1" autoComplete="off" />

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            <motion.div variants={itemVariants} className="space-y-2">
              <label
                className="text-xs font-medium uppercase tracking-wider pl-1 opacity-70"
                style={{ color: themeColors.text }}
              >
                Nom
              </label>
              <input
                type="text"
                name="name"
                placeholder="Ton nom"
                required
                disabled={isSubmitting}
                className="w-full px-5 py-3.5 rounded-xl text-sm focus:outline-none transition-all duration-300 disabled:opacity-50 border"
                style={inputBaseStyle}
                onFocus={(e) => applyFocusStyle(e.target)}
                onBlur={(e) => resetFocusStyle(e.target)}
              />
            </motion.div>

            <motion.div variants={itemVariants} className="space-y-2">
              <label
                className="text-xs font-medium uppercase tracking-wider pl-1 opacity-70"
                style={{ color: themeColors.text }}
              >
                Email
              </label>
              <input
                type="email"
                name="email"
                placeholder="email@exemple.com"
                required
                disabled={isSubmitting}
                className="w-full px-5 py-3.5 rounded-xl text-sm focus:outline-none transition-all duration-300 disabled:opacity-50 border"
                style={inputBaseStyle}
                onFocus={(e) => applyFocusStyle(e.target)}
                onBlur={(e) => resetFocusStyle(e.target)}
              />
            </motion.div>
          </div>

          <motion.div variants={itemVariants} className="space-y-2">
            <label
              className="text-xs font-medium uppercase tracking-wider pl-1 opacity-70"
              style={{ color: themeColors.text }}
            >
              Sujet
            </label>
            <input
              type="text"
              name="subject"
              placeholder="Ex : Mission QA / besoin de renfort"
              required
              disabled={isSubmitting}
              className="w-full px-5 py-3.5 rounded-xl text-sm focus:outline-none transition-all duration-300 disabled:opacity-50 border"
              style={inputBaseStyle}
              onFocus={(e) => applyFocusStyle(e.target)}
              onBlur={(e) => resetFocusStyle(e.target)}
            />
          </motion.div>

          <motion.div variants={itemVariants} className="space-y-2">
            <label
              className="text-xs font-medium uppercase tracking-wider pl-1 opacity-70"
              style={{ color: themeColors.text }}
            >
              Message
            </label>
            <textarea
              rows={5}
              name="message"
              placeholder="Décris ton besoin, le contexte, les délais…"
              required
              disabled={isSubmitting}
              className="w-full px-5 py-3.5 rounded-xl text-sm focus:outline-none transition-all duration-300 disabled:opacity-50 resize-y border"
              style={inputBaseStyle}
              onFocus={(e) => applyFocusStyle(e.target)}
              onBlur={(e) => resetFocusStyle(e.target)}
            />
          </motion.div>

          <motion.button
            type="submit"
            disabled={isSubmitting}
            className="w-full py-4 rounded-xl font-bold text-white shadow-lg transition-all duration-300 relative overflow-hidden group/btn"
            style={{
              background: `linear-gradient(135deg, ${themeColors.primaryColor}, ${themeColors.secondary})`,
              opacity: isSubmitting ? 0.85 : 1,
            }}
            variants={itemVariants}
            whileHover={!isSubmitting ? { scale: 1.02 } : {}}
            whileTap={!isSubmitting ? { scale: 0.98 } : {}}
          >
            <span className="relative z-10 flex items-center justify-center gap-2">
              {isSubmitting ? (
                <>
                  <svg
                    className="animate-spin h-5 w-5 text-white"
                    xmlns="http://www.w3.org/2000/svg"
                    fill="none"
                    viewBox="0 0 24 24"
                  >
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                    <path
                      className="opacity-75"
                      fill="currentColor"
                      d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                    />
                  </svg>
                  Envoi...
                </>
              ) : (
                <>
                  Envoyer <FaPaperPlane size={14} className="group-hover/btn:translate-x-1 transition-transform" />
                </>
              )}
            </span>

            <div className="absolute inset-0 translate-x-[-100%] group-hover/btn:translate-x-[100%] transition-transform duration-700 bg-gradient-to-r from-transparent via-white/20 to-transparent" />
          </motion.button>
        </form>
      </div>
    </motion.div>
  );
}

export default Form;
