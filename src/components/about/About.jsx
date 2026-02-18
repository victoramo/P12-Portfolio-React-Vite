import React from "react";
import { useSelector } from "react-redux";
import SectionHeader from "../SectionHeader";
import EducationTimeLine from "./EducationTimeLine";
import RightSideContent from "./RightSideContent";

function AboutSection() {
  const { themeColors } = useSelector((state) => state.themeReducer);

  return (
    <section
      className="py-16 px-6 md:px-10 lg:px-16"
      style={{ backgroundColor: themeColors.bg }}
      id="about"
    >
      <div className="max-w-6xl mx-auto">
        <SectionHeader title={"À propos"} highlight={"Mon parcours"} />

        <div className="flex flex-col lg:flex-row gap-14">
          <EducationTimeLine />
          <RightSideContent />
        </div>
      </div>
    </section>
  );
}

export default AboutSection;
