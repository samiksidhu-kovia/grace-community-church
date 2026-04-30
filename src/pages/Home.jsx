import { useState } from "react";
import DemoBanner from "../components/church/DemoBanner";
import SiteNav from "../components/church/SiteNav";
import Hero from "../components/church/Hero";
import IdentitySection from "../components/church/IdentitySection.jsx";
import EventsSection from "../components/church/EventsSection.jsx";
import MinistriesSection from "../components/church/MinistriesSection.jsx";
import SermonSection from "../components/church/SermonSection";
import ConnectSection from "../components/church/ConnectSection";
import StayConnected from "../components/church/StayConnected";
import GiveSection from "../components/church/GiveSection";
import SiteFooter from "../components/church/SiteFooter";

export default function Home() {
  const [bannerHeight, setBannerHeight] = useState(0);

  return (
    <div className="min-h-screen">
      <DemoBanner onHeightChange={setBannerHeight} />
      <SiteNav bannerHeight={bannerHeight} />
      <div style={{ paddingTop: bannerHeight }}>
        <Hero />
      </div>
      <IdentitySection />
      <EventsSection />
      <MinistriesSection />
      <SermonSection />
      <ConnectSection />
      <StayConnected />
      <GiveSection />
      <SiteFooter />
    </div>
  );
}