import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import {
  AgentSection,
  ArchitectureSection,
  BatterySection,
  CTASection,
  HeroSection,
  ProblemSection,
  PublicationsSection,
  RagSection,
  ResearchSection,
  ResultsSection,
  ShowcaseSection,
  TeamSection,
} from "@/components/sections";
import { DEFAULT_LANGUAGE } from "@/constants";

export default function Home() {
  // Server Components translate with `translate(language, key)` and receive
  // `language` as a prop; Client Components use the `t()` from
  // `useLanguage()`. Both share one lookup, so the server HTML and the
  // hydrated UI always agree.
  //
  // Everything here is a Server Component except <Navbar> (scroll state) and
  // <ShowcaseSection> (scroll position), so almost none of this page's markup
  // costs the visitor any JavaScript.
  const language = DEFAULT_LANGUAGE;

  return (
    <>
      <Navbar />
      <main id="main-content" tabIndex={-1}>
        <HeroSection language={language} />
        <ProblemSection language={language} />
        <ArchitectureSection language={language} />
        <AgentSection language={language} />
        <RagSection language={language} />
        <BatterySection language={language} />
        <ShowcaseSection />
        <ResultsSection language={language} />
        <ResearchSection language={language} />
        <PublicationsSection language={language} />
        <TeamSection language={language} />
        <CTASection language={language} />
      </main>
      <Footer />
    </>
  );
}
