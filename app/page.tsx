import Benefits from "@/components/Benefits";
import Bonuses from "@/components/Bonuses";
import CaseStudies from "@/components/CaseStudies";
import CTA from "@/components/CTA";
import FAQ from "@/components/FAQ";
import Footer from "@/components/Footer";
import Hero from "@/components/Hero";
import LeadSection from "@/components/LeadSection";
import Navbar from "@/components/Navbar";
import Objections from "@/components/Objections";
import Problem from "@/components/Problem";
import Process from "@/components/Process";
import Proof from "@/components/Proof";
import Services from "@/components/Services";
import Solution from "@/components/Solution";
import Testimonials from "@/components/Testimonials";

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <Problem />
        <Solution />
        <Process />
        <Benefits />
        <Services />
        <Bonuses />
        <Proof />
        <CaseStudies />
        <Testimonials />
        <Objections />
        <FAQ />
        <LeadSection />
        <CTA />
      </main>
      <Footer />
      <a
        href="https://wa.me/9779800000000?text=Hi%2C%20I%20want%20to%20discuss%20Meta%20Ads%20lead%20generation."
        className="fixed bottom-5 right-5 z-50 inline-flex items-center gap-3 rounded-full bg-[#04d866] px-5 py-3 text-sm font-black text-white shadow-xl shadow-emerald-900/20 transition hover:-translate-y-1 hover:bg-[#03c45d] focus:outline-none focus:ring-4 focus:ring-emerald-200"
        aria-label="Chat on WhatsApp"
      >
        <span className="flex h-8 w-8 items-center justify-center rounded-full bg-white/15 ring-1 ring-white/25">
          <svg
            viewBox="0 0 24 24"
            className="h-4 w-4"
            aria-hidden="true"
          >
            <path
              fill="currentColor"
              d="M12.04 4.5a7.47 7.47 0 0 0-6.36 11.39l-.76 2.78 2.85-.75A7.47 7.47 0 1 0 12.04 4.5Zm0 1.35a6.12 6.12 0 0 1 5.2 9.35 6.12 6.12 0 0 1-8.96 1.55l-.2-.12-1.7.45.45-1.65-.14-.22a6.12 6.12 0 0 1 5.35-9.36Zm-2.6 2.9c-.14 0-.36.05-.55.26-.19.2-.73.71-.73 1.74s.75 2.02.85 2.16c.1.14 1.46 2.34 3.62 3.18 1.8.7 2.16.56 2.55.52.39-.04 1.25-.51 1.43-1 .18-.49.18-.91.12-1-.05-.09-.19-.14-.4-.25-.21-.1-1.25-.62-1.44-.69-.19-.07-.33-.1-.47.1-.14.21-.54.69-.66.83-.12.14-.24.16-.45.05-.21-.1-.89-.33-1.69-1.04-.63-.56-1.05-1.25-1.17-1.46-.12-.21-.01-.32.09-.43.09-.09.21-.24.31-.36.1-.12.14-.21.21-.35.07-.14.04-.26-.02-.36-.05-.1-.47-1.13-.65-1.55-.17-.41-.34-.35-.47-.35Z"
            />
          </svg>
        </span>
        WhatsApp Now
      </a>
    </>
  );
}
