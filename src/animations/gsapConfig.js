
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

// Register GSAP plugins
gsap.registerPlugin(ScrollTrigger);

// Global animation defaults
gsap.defaults({
  ease: "power3.out",
  duration: 1,
});

// ScrollTrigger global settings
ScrollTrigger.config({
  autoRefreshEvents: "visibilitychange,DOMContentLoaded,load,resize",
  ignoreMobileResize: true,
});

// Reusable animation settings
export const animationConfig = {
  duration: 1,
  ease: "power3.out",
  stagger: 0.15,
};

export const scrollConfig = {
  start: "top 85%",
  toggleActions: "play none none reverse",
};

// Refresh ScrollTrigger after page layout changes
export const refreshScroll = () => {
  ScrollTrigger.refresh();
};

export { gsap, ScrollTrigger };
