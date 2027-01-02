
import { gsap, ScrollTrigger } from "./gsapConfig";

// Fade + Up animation
export const fadeUp = (element, options = {}) => {
  if (!element) return;

  return gsap.fromTo(
    element,
    {
      opacity: 0,
      y: options.y ?? 60,
    },
    {
      opacity: 1,
      y: 0,
      duration: options.duration ?? 1,
      stagger: options.stagger ?? 0.15,
      ease: options.ease ?? "power3.out",
      scrollTrigger: {
        trigger: options.trigger || element,
        start: options.start || "top 85%",
        toggleActions: "play none none reverse",
      },
    }
  );
};

// Fade + Left animation
export const fadeLeft = (element, options = {}) => {
  if (!element) return;

  return gsap.fromTo(
    element,
    {
      opacity: 0,
      x: -80,
    },
    {
      opacity: 1,
      x: 0,
      duration: options.duration ?? 1,
      ease: "power3.out",
      scrollTrigger: {
        trigger: options.trigger || element,
        start: options.start || "top 85%",
        toggleActions: "play none none reverse",
      },
    }
  );
};

// Fade + Right animation
export const fadeRight = (element, options = {}) => {
  if (!element) return;

  return gsap.fromTo(
    element,
    {
      opacity: 0,
      x: 80,
    },
    {
      opacity: 1,
      x: 0,
      duration: options.duration ?? 1,
      ease: "power3.out",
      scrollTrigger: {
        trigger: options.trigger || element,
        start: options.start || "top 85%",
        toggleActions: "play none none reverse",
      },
    }
  );
};

// Scale animation
export const scaleReveal = (element, options = {}) => {
  if (!element) return;

  return gsap.fromTo(
    element,
    {
      opacity: 0,
      scale: 0.85,
    },
    {
      opacity: 1,
      scale: 1,
      duration: options.duration ?? 1.2,
      ease: "power3.out",
      scrollTrigger: {
        trigger: options.trigger || element,
        start: options.start || "top 85%",
        toggleActions: "play none none reverse",
      },
    }
  );
};

// Stagger animation for multiple elements
export const staggerReveal = (elements, options = {}) => {
  if (!elements || !elements.length) return;

  return gsap.fromTo(
    elements,
    {
      opacity: 0,
      y: options.y ?? 50,
    },
    {
      opacity: 1,
      y: 0,
      duration: options.duration ?? 0.9,
      stagger: options.stagger ?? 0.15,
      ease: "power3.out",
      scrollTrigger: {
        trigger: options.trigger || elements[0],
        start: options.start || "top 85%",
        toggleActions: "play none none reverse",
      },
    }
  );
};

// Cleanup all scroll animations
export const cleanupScrollAnimations = () => {
  ScrollTrigger.getAll().forEach((trigger) => trigger.kill());
};
