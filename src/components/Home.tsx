import { Hero } from "./Hero";
import { CinematicExperience } from "./CinematicExperience";
import { ImmersiveStory } from "./ImmersiveStory";
import { Services } from "./Services";
import { About } from "./About";
import { Contact } from "./Contact";
import { Team } from "./Team";
import { Footer } from "./Footer";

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
        <Services />
        <About />
        <Team />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
