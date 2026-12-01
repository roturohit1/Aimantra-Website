"use client";

import Projects from "../Projects/Projects";
import WhyChooseus from "../WhyChooseus/WhyChooseus";
import TechOrbit from "../TechStack/TechOrbit";
import Hero from "../Hero/Hero";
import SectionWrapper from "../Animations/SectionWrapper";
import About2 from "../about2/about2";
import CeoSection from "../Leadership/CeoSection";

const Landing = () => {
  return (
    <>
      <Hero />

      <SectionWrapper from="left">
        <About2 />
      </SectionWrapper>

      <SectionWrapper from="up">
        <CeoSection />
      </SectionWrapper>

      <SectionWrapper from="right">
        <TechOrbit />
      </SectionWrapper>

      <Projects expandOnScroll={false} />

      <WhyChooseus />
    </>
  );
};

export default Landing;
