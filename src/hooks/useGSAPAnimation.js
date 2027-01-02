
import { useLayoutEffect, useRef } from "react";
import gsap from "gsap";

export const useGSAPAnimation = (animationCallback, dependencies = []) => {
  const containerRef = useRef(null);

  useLayoutEffect(() => {
    if (!containerRef.current) return;

    const ctx = gsap.context(() => {
      animationCallback(containerRef.current);
    }, containerRef);

    return () => ctx.revert();
  }, dependencies);

  return containerRef;
};
