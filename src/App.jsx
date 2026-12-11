import { useEffect, useMemo, useRef, useState } from "react";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Marquee from "./components/Marquee";
import Credibility from "./components/Credibility";
import Oneline from "./components/Oneline";
import Problem from "./components/Problem";
import Benefits from "./components/Benefits";
import System from "./components/System";
import LinkedInEvidence from "./components/LinkedInEvidence";
import WhatWeAreNot from "./components/WhatWeAreNot";
import GettingStarted from "./components/GettingStarted";
import FAQ from "./components/FAQ";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import Privacy from "./pages/Privacy";
import Terms from "./pages/Terms";
import { useFxInteractions } from "./hooks/useFxInteractions";
import { useScrollToTopOnLoad } from "./hooks/useScrollToTopOnLoad";
import { usePageMeta } from "./hooks/usePageMeta";
import {
  HOME_CANONICAL,
  HOME_DESCRIPTION,
  HOME_TITLE,
  buildFaqSchema,
  buildHomeBreadcrumbSchema,
} from "./seo/homeMeta";

function getRoute() {
  const path = window.location.pathname.replace(/\/+$/, "") || "/";
  if (path === "/privacy") return "privacy";
  if (path === "/terms") return "terms";
  return "home";
}

function HomePage() {
  const rootRef = useRef(null);
  const spotRef = useRef(null);
  const progRef = useRef(null);
  const bookingUrl = import.meta.env.VITE_CAL_BOOKING_URL || "https://cal.com/theframex/30min";

  const homeJsonLd = useMemo(() => [buildHomeBreadcrumbSchema(), buildFaqSchema()], []);

  useScrollToTopOnLoad();
  useFxInteractions(rootRef, spotRef, progRef, bookingUrl);
  usePageMeta({
    title: HOME_TITLE,
    description: HOME_DESCRIPTION,
    canonical: HOME_CANONICAL,
    ogType: "website",
    jsonLd: homeJsonLd,
  });

  return (
    <div className="fx fx-js" id="fxRoot" ref={rootRef}>
      <div className="fx-light" aria-hidden="true">
        <div className="fx-spot" id="fxSpot" ref={spotRef} />
      </div>
      <div className="fx-prog" aria-hidden="true" id="fxProg" ref={progRef} />
      <div className="fx-body">
        <Navbar />
        <Hero />
        <Marquee />
        <Credibility />
        <Oneline />
        <Problem />
        <Benefits />
        <System />
        <LinkedInEvidence />
        <WhatWeAreNot />
        <GettingStarted />
        <FAQ />
        <Contact />
        <Footer />
      </div>
    </div>
  );
}

export default function App() {
  const [route, setRoute] = useState(getRoute);

  useEffect(() => {
    const onNav = () => setRoute(getRoute());
    window.addEventListener("popstate", onNav);
    return () => window.removeEventListener("popstate", onNav);
  }, []);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [route]);

  if (route === "privacy") return <Privacy />;
  if (route === "terms") return <Terms />;
  return <HomePage />;
}
