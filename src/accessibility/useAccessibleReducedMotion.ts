import { useEffect, useState } from "react";

export function useAccessibleReducedMotion() {
  const [system, setSystem] = useState(() => window.matchMedia("(prefers-reduced-motion: reduce)").matches);
  const [enabled, setEnabled] = useState(() => document.documentElement.dataset.accessibilityReducedMotion === "true");
  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    const updateSystem = () => setSystem(media.matches);
    media.addEventListener("change", updateSystem);
    const update = () => setEnabled(document.documentElement.dataset.accessibilityReducedMotion === "true");
    window.addEventListener("accessibility-preferences-change", update);
    update();
    return () => {
      media.removeEventListener("change", updateSystem);
      window.removeEventListener("accessibility-preferences-change", update);
    };
  }, []);
  return !!system || enabled;
}
