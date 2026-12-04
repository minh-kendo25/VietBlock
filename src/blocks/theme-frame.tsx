import React, { createContext, useContext } from "react";
const MotionContext = createContext(true);
export const useMotionEnabled = () => useContext(MotionContext);
export type ThemeStyle =
  | "clean"
  | "midnight"
  | "brutal"
  | "glass"
  | "editorial"
  | "soft";
export type ThemeColor =
  | "emerald"
  | "indigo"
  | "rose"
  | "amber"
  | "cyan"
  | "violet"
  | "slate"
  | "lime";
export interface ThemeFrameProps {
  theme?: ThemeStyle;
  color?: ThemeColor;
  children: React.ReactNode;
  /** Respects the operating system's reduced-motion preference as well. */
  motion?: boolean;
}
/** Include viet-ui-blocks/styles.css once in your application. */
export function ThemeFrame({
  theme = "clean",
  color = "emerald",
  children,
  motion = true,
}: ThemeFrameProps) {
  return (
    <MotionContext.Provider value={motion}>
      <div
        className={`vb-theme vb-theme-${theme} vb-color-${color}`}
        data-motion={motion ? "on" : "off"}
      >
        {children}
      </div>
    </MotionContext.Provider>
  );
}
