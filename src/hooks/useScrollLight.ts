import { useEffect } from "react";

const START_Y = 8;
const END_Y = 92;

export function useScrollLight() {
  useEffect(() => {
    const root = document.documentElement;
    const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    let current = START_Y;
    let target = START_Y;
    let frame = 0;

    const setLight = (value: number) => {
      root.style.setProperty("--light-y", `${value}%`);
      root.style.setProperty("--light-y-2", `${18 + value * 0.62}%`);
    };

    const readTarget = () => {
      if (motionQuery.matches) return START_Y;
      const max = Math.max(1, root.scrollHeight - window.innerHeight);
      const progress = Math.min(1, Math.max(0, window.scrollY / max));
      return START_Y + progress * (END_Y - START_Y);
    };

    const tick = () => {
      current += (target - current) * 0.14;
      if (Math.abs(target - current) < 0.08) current = target;
      setLight(current);
      frame = current === target ? 0 : window.requestAnimationFrame(tick);
    };

    const update = () => {
      target = readTarget();
      if (motionQuery.matches) {
        current = START_Y;
        setLight(START_Y);
        return;
      }
      if (!frame) frame = window.requestAnimationFrame(tick);
    };

    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    motionQuery.addEventListener("change", update);

    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
      motionQuery.removeEventListener("change", update);
      if (frame) window.cancelAnimationFrame(frame);
    };
  }, []);
}
