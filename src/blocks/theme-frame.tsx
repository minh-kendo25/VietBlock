import React from "react";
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
}
/** Include viet-ui-blocks/styles.css once in your application. */
export function ThemeFrame({
  theme = "clean",
  color = "emerald",
  children,
}: ThemeFrameProps) {
  return (
    <div className={`vb-theme vb-theme-${theme} vb-color-${color}`}>
      {children}
    </div>
  );
}
