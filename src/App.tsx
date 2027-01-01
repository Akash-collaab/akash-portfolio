import { portfolioContent } from './data/portfolio';
import { About } from './components/About';
import { ContactSection } from './components/ContactSection';
import { ExperienceSection } from './components/ExperienceSection';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { ProjectsSection } from './components/ProjectsSection';
import { PublicationsSection } from './components/PublicationsSection';
import { SkillsSection } from './components/SkillsSection';

export function App() {
  const { meta, profile, about, disciplines } = portfolioContent;
  const notices = meta.showPlaceholderNotices;

  return (
    <div className="min-h-screen bg-paper text-ink">
      <Header name={profile.shortName} />

      <main id="main-content">
        <Hero
          profile={profile}
          disciplines={disciplines}
          showPlaceholderNotices={notices}
        />

        <About about={about} showPlaceholderNotices={notices} />

        <ExperienceSection
          id="experience"
          title="Professional Experience"
          description="Software engineering roles and production systems delivered."
          entries={portfolioContent.professionalExperience}
          surface="paper"
          showPlaceholderNotices={notices}
        />

        <ExperienceSection
          id="teaching"
          title="Teaching Experience"
          description="Computer science instruction, curriculum design, and laboratory mentorship."
          entries={portfolioContent.teachingExperience}
          surface="white"
          showPlaceholderNotices={notices}
        />

        <SkillsSection
          groups={portfolioContent.skillGroups}
          showPlaceholderNotices={notices}
        />

        <ProjectsSection
          projects={portfolioContent.projects}
          showPlaceholderNotices={notices}
        />

        <PublicationsSection
          publications={portfolioContent.publications}
          showPlaceholderNotices={notices}
        />

        <ContactSection
          profile={profile}
          contact={portfolioContent.contact}
          showPlaceholderNotices={notices}
        />
      </main>

      <Footer name={profile.fullName} meta={meta} />
    </div>
  );
}

export default App;
