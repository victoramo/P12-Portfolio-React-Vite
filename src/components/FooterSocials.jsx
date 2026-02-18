import React from "react";
import { useSelector } from "react-redux";
import { FiGithub, FiLinkedin } from "react-icons/fi";
import { FaWhatsapp, FaInstagram } from "react-icons/fa";
import { FaXTwitter } from "react-icons/fa6";

const FooterSocials = () => {
  const { themeColors } = useSelector((state) => state.themeReducer);

  const socials = [
    {
      id: "whatsapp",
      icon: FaWhatsapp,
      label: "WhatsApp",
      url: "https://wa.me/213550669937",
      color: "#25D366",
    },
    {
      id: "linkedin",
      icon: FiLinkedin,
      label: "LinkedIn",
      url: "https://www.linkedin.com/in/ramo-b-8321a1284/",
      color: "#0A66C2",
    },
    {
      id: "github",
      icon: FiGithub,
      label: "GitHub",
      url: "https://github.com/victoramo",
      color: themeColors?.text || "#fff",
    },
    {
      id: "instagram",
      icon: FaInstagram,
      label: "Instagram",
      url: "https://www.instagram.com/boukersi.ramo?igsh=MW5oNXg4ZjZmOGo3NA==",
      color: "#E1306C",
    },
    {
      id: "x",
      icon: FaXTwitter,
      label: "X",
      url: "https://x.com/aomar_boukersi",
      color: themeColors?.text || "#fff",
    },
  ];

  return (
    <div className="flex items-center justify-center flex-wrap gap-3">
      {socials.map((social) => {
        const Icon = social.icon;

        return (
          <a
            key={social.id}
            href={social.url}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={social.label}
            title={social.label}
            className="group flex items-center justify-center h-[50px] w-[50px] rounded-xl shadow-md transition-all duration-300 hover:scale-110"
            style={{
              backgroundColor: themeColors?.bg || "rgba(255,255,255,0.03)",
              border: `1px solid ${
                themeColors?.borderLight || "rgba(255,255,255,0.08)"
              }`,
            }}
          >
            <Icon
              className="w-6 h-6 transition-transform duration-300 group-hover:scale-110"
              style={{ color: social.color }}
            />
          </a>
        );
      })}
    </div>
  );
};

export default FooterSocials;
