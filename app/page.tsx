import About from "@/components/about";
import Chatbot from "@/components/chatbot";
import Contact from "@/components/contact";
import Experience from "@/components/experience";

import Intro from "@/components/intro";
import Projects from "@/components/projects";
import Research from "@/components/research";
import PeerReview from "@/components/peer-review";
import DomainFocus from "@/components/domain-focus";
import SectionDivider from "@/components/section-divider";
import Skills from "@/components/skills";

export default function Home() {
  return (
    <main className="flex flex-col items-center">
      <Intro />
      <SectionDivider />
      <Research />
      <PeerReview />
      <DomainFocus />
      <About />
      <Projects />
      <Skills />
      <Experience />
      <Contact />
    </main>
  );
}
