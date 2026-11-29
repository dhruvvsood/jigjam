import { Nav } from "@/features/landing/Nav";
import { Hero } from "@/features/landing/Hero";
import { MadeForStrip } from "@/features/landing/MadeForStrip";
import { HowItWorks } from "@/features/landing/HowItWorks";
import { LiveHands } from "@/features/landing/LiveHands";
import { TableFeature } from "@/features/landing/TableFeature";
import { GameModes } from "@/features/landing/GameModes";
import { CutsAndSizes } from "@/features/landing/CutsAndSizes";
import { UseCases } from "@/features/landing/UseCases";
import { Faq } from "@/features/landing/Faq";
import { FinalCta } from "@/features/landing/FinalCta";
import { BackToTop } from "@/features/landing/BackToTop";
import { Footer } from "@/features/landing/Footer";

export default function Home() {
  return (
    <>
      <Nav />
      <main className="overflow-x-clip">
        <Hero />
        <MadeForStrip />
        <HowItWorks />
        <LiveHands />
        <TableFeature />
        <GameModes />
        <CutsAndSizes />
        <UseCases />
        <Faq />
        <FinalCta />
      </main>
      <Footer />
      <BackToTop />
    </>
  );
}
