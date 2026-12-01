import { createFileRoute } from "@tanstack/react-router";
import Nav from "@/components/Nav";
import MatrixRain from "@/components/MatrixRain";
import DataLines from "@/components/DataLines";
import ScrollProgress from "@/components/ScrollProgress";
import CursorGlow from "@/components/CursorGlow";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Expertise from "@/components/Expertise";
import Experience from "@/components/Experience";
import Education from "@/components/Education";
import Certifications from "@/components/Certifications";
import Projects from "@/components/Projects";
import TerminalSection from "@/components/TerminalSection";
import CvVault from "@/components/CvVault";
import Skills from "@/components/Skills";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import BackToTop from "@/components/BackToTop";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Hugo Esperanço — Engenheiro Informático | Redes & Cibersegurança" },
      {
        name: "description",
        content:
          "Portfólio de Hugo Esperanço, Engenheiro Informático e de Telecomunicações: infraestruturas IT, redes, cibersegurança, sistemas Windows e certificações Cisco.",
      },
      { property: "og:title", content: "Hugo Esperanço — Engenheiro Informático" },
      {
        property: "og:description",
        content: "IT Systems · Networking · Cybersecurity. Portfólio interativo com CV digital protegido.",
      },
      { property: "og:type", content: "website" },
    ],
  }),
  component: Home,
});

function Home() {
  return (
    <div className="relative">
      <MatrixRain />
      <DataLines />
      <CursorGlow />
      <ScrollProgress />
      <Nav />
      <main>
        <Hero />
        <About />
        <Expertise />
        <Experience />
        <Education />
        <Certifications />
        <Projects />
        <TerminalSection />
        <CvVault />
        <Skills />
        <Contact />
      </main>
      <Footer />
      <BackToTop />
    </div>
  );
}