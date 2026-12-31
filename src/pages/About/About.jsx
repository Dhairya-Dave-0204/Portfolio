import AboutIntro from "./components/AboutIntro";
import Journey from "./components/Journey";
import DevelopmentApproach from "./components/DevelopmentApproach";
import Education from "./components/Education";
import Achievements from "./components/Achievements";
import Leadership from "./components/Leadership";
import Section from "@/components/common/Section";
import BeyondCode from "@/components/personal/BeyondCode";

export default function About() {
  return (
    <>
      <AboutIntro />
      <Journey />
      <DevelopmentApproach />
      <Education />
      <Achievements />
      <Leadership />
      <Section title="Beyond code">
        <BeyondCode />
      </Section>
    </>
  );
}
