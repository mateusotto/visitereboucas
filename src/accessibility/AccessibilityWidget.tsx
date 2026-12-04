import { useEffect } from "react";
import { initializeAccessibility } from "./integration";
import "../styles/accessibility.css";

/** Mounted once outside route suspense, including /sale and /presentation. */
export default function AccessibilityWidget() {
  useEffect(() => { void initializeAccessibility(); }, []);
  return null;
}
