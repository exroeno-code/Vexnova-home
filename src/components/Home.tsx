import { lazy } from "react";
import { Hero } from "./Hero";
import { CinematicExperience } from "./CinematicExperience";
import { ImmersiveStory } from "./ImmersiveStory";
import { DeferredSection } from "./DeferredSection";
import { Contact } from "./Contact";

const Services = lazy(() => import("./Services").then(({ Services }) => ({ default: Services })));
const About = lazy(() => import("./About").then(({ About }) => ({ default: About })));
const Team = lazy(() => import("./Team").then(({ Team }) => ({ default: Team })));
const Footer = lazy(() => import("./Footer").then(({ Footer }) => ({ default: Footer })));

export function Home() {
  return (
    <div className="min-h-screen bg-background text-foreground" style={{ overflow: "visible" }}>
      <main className="relative" role="main" style={{ overflow: "visible" }}>
        <CinematicExperience>
          <section id="hero" aria-label="Hero section">
            <Hero />
          </section>
          <ImmersiveStory />
        </CinematicExperience>
        <DeferredSection id="services-deferred" label="Services" estimatedHeight={1050}>
          <Services />
        </DeferredSection>
        <DeferredSection id="about-deferred" label="About Vexnova Labs" estimatedHeight={900}>
          <About />
        </DeferredSection>
        <DeferredSection id="team-deferred" label="Leadership" estimatedHeight={620}>
          <Team />
        </DeferredSection>
      </main>
      <Contact />
      <DeferredSection id="footer-deferred" label="Site footer" estimatedHeight={520}>
        <Footer />
      </DeferredSection>
    </div>
  );
}
