"use client";
import { useEffect } from "react";

export function SmoothScroll({ children }: { children: React.ReactNode }) {
  useEffect(() => {
    if (typeof window === "undefined") return;

    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    let lenisInstance: any = null;
    let tickerFn: ((time: number) => void) | null = null;

    const initialize = async () => {
      const [{ gsap }, { ScrollTrigger }, Lenis] = await Promise.all([
        import("gsap"),
        import("gsap/ScrollTrigger"),
        import("lenis"),
      ]);

      gsap.registerPlugin(ScrollTrigger);

      lenisInstance = new Lenis.default({
        duration: 0.9,
        easing: (t: number) => 1 - Math.pow(1 - t, 3),
        smoothWheel: true,
        touchMultiplier: 1.5,
      });

      lenisInstance.on("scroll", () => ScrollTrigger.update());

      tickerFn = (time: number) => lenisInstance.raf(time * 1000);
      gsap.ticker.add(tickerFn);
      gsap.ticker.lagSmoothing(0);
    };

    initialize();

    return () => {
      if (lenisInstance) {
        lenisInstance.destroy();
      }
      if (tickerFn) {
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        import("gsap").then(({ gsap }) => gsap.ticker.remove(tickerFn as any));
      }
    };
  }, []);

  return <>{children}</>;
}
