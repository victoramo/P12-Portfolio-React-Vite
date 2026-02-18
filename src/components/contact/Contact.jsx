import React from "react";
import { useSelector } from "react-redux";
import { motion } from "framer-motion";
import SectionHeader from "../SectionHeader";
import Form from "./Form";

const ContactSection = () => {
  const { themeColors } = useSelector((state) => state.themeReducer);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.1, delayChildren: 0.2 },
    },
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: { duration: 0.5, ease: "easeOut" },
    },
  };

  const contactItems = [
    {
      icon: "Mail",
      title: "Email",
      value: "boukersi.ramo@gmail.com",
      href: "mailto:boukersi.ramo@gmail.com",
      desc: "Écris-moi à tout moment.",
    },
    {
      icon: "WhatsApp",
      title: "WhatsApp",
      value: "+213 550 669 937",
      href: "https://wa.me/213550669937",
      desc: "Contact rapide via WhatsApp.",
    },
    {
      icon: "MapPin",
      title: "Localisation",
      value: "Île-de-France — 95870 Bezons",
      href: "https://www.google.com/maps?q=48.929829,2.222051084655211",
      desc: "Disponible en hybride / remote.",
    },
    {
      icon: "LinkedIn",
      title: "LinkedIn",
      value: "ramo-b-8321a1284",
      href: "https://www.linkedin.com/in/ramo-b-8321a1284/",
      desc: "Mon profil LinkedIn.",
    },
    {
      icon: "GitHub",
      title: "GitHub",
      value: "victoramo",
      href: "https://github.com/victoramo",
      desc: "Mes projets & repositories.",
    },
  ];

  // ✅ Embed Google Maps basé sur latitude/longitude
  // Utilise la recherche directe (stable & simple)
  const mapSrc =
    "https://www.google.com/maps?q=48.929829,2.222051084655211&z=15&output=embed";

  return (
    <section
      id="contact"
      className="relative overflow-hidden py-24"
      style={{ backgroundColor: themeColors.bg }}
    >
      {/* Background Gradients */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none">
        <div
          className="absolute top-[10%] left-[-10%] w-[40%] h-[40%] rounded-full blur-[120px] opacity-20"
          style={{ backgroundColor: themeColors.primaryColor }}
        />
        <div
          className="absolute bottom-[10%] right-[-5%] w-[30%] h-[30%] rounded-full blur-[100px] opacity-15"
          style={{ backgroundColor: themeColors.secondary }}
        />
      </div>

      <div className="max-w-screen-xl mx-auto px-6 relative z-10">
        <SectionHeader
          highlight={"Contact"}
          subtitle={`Tu veux échanger sur une mission QA / automatisation ? Je suis dispo.`}
        />

        <motion.div
          className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-start mt-16"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={containerVariants}
        >
          {/* Contact Form */}
          <Form itemVariants={itemVariants} />

          {/* Contact Info */}
          <motion.div className="space-y-8" variants={containerVariants}>
            <div className="flex flex-col gap-6">
              {contactItems.map((item, i) => (
                <motion.div
                  className="flex items-center gap-6 p-6 rounded-2xl border transition-all duration-300 group hover:shadow-lg"
                  key={i}
                  variants={itemVariants}
                  style={{
                    backgroundColor: "rgba(255, 255, 255, 0.03)",
                    borderColor: "rgba(255, 255, 255, 0.05)",
                  }}
                  whileHover={{
                    scale: 1.02,
                    borderColor: `${themeColors.primaryColor}40`,
                    backgroundColor: "rgba(255, 255, 255, 0.05)",
                  }}
                >
                  <div
                    className="w-14 h-14 rounded-2xl flex items-center justify-center shadow-lg transition-transform duration-500 group-hover:rotate-12"
                    style={{
                      background: `linear-gradient(135deg, ${themeColors.primaryColor}20, ${themeColors.primaryColor}10)`,
                      border: `1px solid ${themeColors.primaryColor}30`,
                      color: themeColors.primaryColor,
                    }}
                  >
                    <i className="w-6 h-6">
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        className="w-full h-full"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                        strokeWidth={2}
                      >
                        {item.icon === "Mail" && (
                          <>
                            <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
                            <polyline points="22,6 12,13 2,6" />
                          </>
                        )}

                        {item.icon === "WhatsApp" && (
                          <>
                            <path d="M20.52 3.48A11.94 11.94 0 0 0 12 0C5.37 0 .03 5.34.03 11.97c0 2.11.55 4.17 1.6 6L0 24l6.2-1.62a11.93 11.93 0 0 0 5.8 1.48h.01c6.63 0 11.97-5.34 11.97-11.97 0-3.2-1.25-6.2-3.46-8.41Z" />
                            <path
                              d="M17.52 14.4c-.3-.15-1.77-.87-2.04-.96-.27-.1-.47-.15-.66.15-.2.3-.76.96-.93 1.15-.17.2-.34.22-.64.07-.3-.15-1.25-.46-2.38-1.46-.88-.78-1.47-1.75-1.64-2.04-.17-.3-.02-.46.13-.61.14-.14.3-.34.45-.51.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.07-.15-.66-1.6-.9-2.2-.24-.58-.48-.5-.66-.5h-.56c-.2 0-.52.07-.8.37-.27.3-1.05 1.02-1.05 2.5 0 1.47 1.08 2.9 1.23 3.1.15.2 2.12 3.23 5.14 4.53.72.31 1.28.5 1.72.64.72.23 1.38.2 1.9.12.58-.09 1.77-.72 2.02-1.41.25-.7.25-1.29.17-1.41-.08-.12-.27-.2-.57-.35Z"
                              fill="currentColor"
                              stroke="none"
                            />
                          </>
                        )}

                        {item.icon === "MapPin" && (
                          <>
                            <path d="M21 10c0 7-9 13-9 13S3 17 3 10a9 9 0 0 1 18 0z" />
                            <circle cx="12" cy="10" r="3" />
                          </>
                        )}

                        {item.icon === "LinkedIn" && (
                          <>
                            <path
                              d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4V9h4v2a4 4 0 0 1 2-3z"
                              strokeLinecap="round"
                              strokeLinejoin="round"
                            />
                            <rect
                              x="2"
                              y="9"
                              width="4"
                              height="12"
                              strokeLinecap="round"
                              strokeLinejoin="round"
                            />
                            <circle
                              cx="4"
                              cy="4"
                              r="2"
                              strokeLinecap="round"
                              strokeLinejoin="round"
                            />
                          </>
                        )}

                        {item.icon === "GitHub" && (
                          <>
                            <path
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              d="M9 19c-4 1.5-4-2.5-6-3m12 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 18 3.77 5.07 5.07 0 0 0 17.91 1S16.73.65 14 2.48a13.38 13.38 0 0 0-5 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 3.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22"
                            />
                          </>
                        )}
                      </svg>
                    </i>
                  </div>

                  <div>
                    <h4
                      className="text-sm font-medium opacity-60 mb-0.5"
                      style={{ color: "white" }}
                    >
                      {item.title}
                    </h4>

                    {item.href ? (
                      <a
                        href={item.href}
                        target="_blank"
                        rel="noreferrer"
                        className="text-lg font-bold hover:underline decoration-2 underline-offset-4 transition-all duration-300 block"
                        style={{
                          color: "white",
                          decorationColor: themeColors.primaryColor,
                        }}
                      >
                        {item.value}
                      </a>
                    ) : (
                      <p className="text-lg font-bold" style={{ color: "white" }}>
                        {item.value}
                      </p>
                    )}

                    <p
                      className="text-xs opacity-40 mt-1"
                      style={{ color: "white" }}
                    >
                      {item.desc}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>

            {/* Map */}
            <motion.div
              className="rounded-3xl overflow-hidden h-64 w-full border relative group"
              style={{
                backgroundColor: "rgba(255, 255, 255, 0.03)",
                border: "1px solid rgba(255, 255, 255, 0.05)",
              }}
              variants={itemVariants}
              whileHover={{
                scale: 1.01,
                borderColor: `${themeColors.primaryColor}30`,
              }}
            >
              <div className="absolute inset-0 flex items-center justify-center opacity-90 group-hover:opacity-100 transition-opacity duration-500">
                <iframe
                  src={mapSrc}
                  width="100%"
                  height="100%"
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  title="Bezons — Île-de-France"
                />
              </div>

              <div
                className="absolute inset-0 pointer-events-none"
                style={{ boxShadow: "inset 0 0 50px rgba(0,0,0,0.5)" }}
              />
            </motion.div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default ContactSection;
