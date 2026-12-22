export interface Meta {
  [id: string]: { vi: string; en: string; description?: {vi: string; en: string}; component: string; files: string[] };
}
export let en = false;
export function chooseLanguage(english: boolean) {
  en = english;
}
export const t = (vi: string, english: string) => (en ? english : vi);
export const themes = [
  "clean",
  "midnight",
  "editorial",
  "brutal",
  "soft",
  "glass",
] as const;
export const layouts = ["left", "center", "wide"];
