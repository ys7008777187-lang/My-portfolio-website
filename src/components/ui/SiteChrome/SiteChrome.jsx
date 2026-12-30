"use client";

import { usePathname } from "next/navigation";
import { useTheme } from "@/context/ThemeContext";
import HomeHeader from "../Navbar/HomeHeader";
import IntroLoader from "../IntroLoader/IntroLoader";
import Footer from "../Footer/Footer";
import ScrollToTop from "../ScrollToTop/ScrollToTop";
import FlowingRibbon from "../FlowingRibbon/FlowingRibbon";

/**
 * Provides the unified navigation bar across every route while isolating homepage hero
 * scoping and preserving Creative Studio's bespoke dark canvas and slim footer.
 */
export default function SiteChrome({ children }) {
  const pathname = usePathname() || "/";
  const { theme } = useTheme();
  const isStudioRoute =
    pathname === "/creative-studio" || pathname.startsWith("/creative-studio/");
  const isHomeRoute = pathname === "/" || pathname === "";

  if (isHomeRoute) {
    return (
      <>
        <IntroLoader />
        <a href="#main-content" className="skip-link">
          Skip to content
        </a>
        <FlowingRibbon />
        <div className="yh" data-theme={theme} data-yash-hero="">
          <HomeHeader withSpacer />
          <div id="main-content">{children}</div>
        </div>
        <Footer />
        <ScrollToTop />
      </>
    );
  }

  return (
    <>
      <IntroLoader />
      <a href={isStudioRoute ? "#studio-main" : "#main-content"} className="skip-link">
        Skip to content
      </a>
      {!isStudioRoute && <FlowingRibbon />}
      <div className="yh yh-nav-host" data-theme={isStudioRoute ? "dark" : theme}>
        <HomeHeader withSpacer={isStudioRoute} />
      </div>
      <div id="main-content">{children}</div>
      {!isStudioRoute && <Footer />}
      {!isStudioRoute && <ScrollToTop />}
    </>
  );
}
