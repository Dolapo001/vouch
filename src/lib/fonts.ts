import { Geist_Mono, Hanken_Grotesk, Newsreader } from "next/font/google";

/** Editorial display serif — marketing headlines and large numerals. */
export const fontDisplay = Newsreader({
  subsets: ["latin"],
  variable: "--font-newsreader",
  axes: ["opsz"],
  style: ["normal", "italic"],
  display: "swap",
});

/** Interface sans — application UI and body copy. */
export const fontSans = Hanken_Grotesk({
  subsets: ["latin"],
  variable: "--font-hanken",
  display: "swap",
});

/** Monospace — hashes, IDs, code blocks. */
export const fontMono = Geist_Mono({
  subsets: ["latin"],
  variable: "--font-geist-mono",
  display: "swap",
});

export const fontVariables = [fontDisplay.variable, fontSans.variable, fontMono.variable].join(" ");
