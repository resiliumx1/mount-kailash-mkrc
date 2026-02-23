import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { Hero } from "@/components/sections/Hero";
import { TrustBar } from "@/components/sections/TrustBar";
import { Guarantee } from "@/components/sections/Guarantee";
import { Services } from "@/components/sections/Services";
import { Results } from "@/components/sections/Results";
import { Process } from "@/components/sections/Process";
import { Testimonials } from "@/components/sections/Testimonials";
import { RecentWins } from "@/components/sections/RecentWins";
import { About } from "@/components/sections/About";
import { FinalCTA } from "@/components/sections/FinalCTA";
import { WhatsAppChatWidget } from "@/components/ui/WhatsAppChatWidget";
import { ExitIntentModal } from "@/components/ui/ExitIntentModal";
import { MobileStickyBar } from "@/components/ui/MobileStickyBar";

export default function Home() {
  return (
    <>
      <Navbar />
      <main className="pb-20 md:pb-0">
        <Hero />
        <TrustBar />
        <Guarantee />
        <Services />
        <Results />
        <Process />
        <Testimonials />
        <RecentWins />
        <About />
        <FinalCTA />
      </main>
      <Footer />
      <WhatsAppChatWidget />
      <ExitIntentModal />
      <MobileStickyBar />
    </>
  );
}
