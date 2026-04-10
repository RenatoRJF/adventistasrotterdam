import { Header } from "@/components/header";
import { Hero } from "@/components/hero";
import { QuickInfo } from "@/components/quick-info";
import { EventBanner } from "@/components/event-banner";
import { About } from "@/components/about";
import { Pastor } from "@/components/pastor";
import { BibleStudies } from "@/components/bible-studies";
import { Videos } from "@/components/videos";
import { InstagramFeed } from "@/components/instagram-feed";
import { SocialLinks } from "@/components/social-links";
import { VisitUs } from "@/components/visit-us";
import { DutchUnion } from "@/components/dutch-union";
import { Footer } from "@/components/footer";

export default function Home() {
  return (
    <>
      <Header />
      <Hero />
      <QuickInfo />
      <EventBanner />
      <About />
      <Pastor />
      <BibleStudies />
      <Videos />
      <InstagramFeed />
      <SocialLinks />
      <VisitUs />
      <DutchUnion />
      <Footer />
    </>
  );
}
