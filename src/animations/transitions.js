
import { gsap } from "./gsapConfig";

// Page entrance animation
export const pageEnter = (element) => {
  if (!element) return;

  return gsap.fromTo(
    element,
    {
      opacity: 0,
      y: 35,
      scale: 0.98,
    },
    {
      opacity: 1,
      y: 0,
      scale: 1,
      duration: 0.8,
      ease: "power3.out",
      clearProps: "all",
    }
  );
};

// Page exit animation
export const pageExit = (element) => {
  if (!element) return;

  return gsap.to(element, {
    opacity: 0,
    y: -20,
    scale: 0.98,
    duration: 0.4,
    ease: "power2.inOut",
  });
};
