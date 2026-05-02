/**
 * ─────────────────────────────────────────────────────────────
 *  SOCIAL ACCOUNTS CONFIG
 *  Fill in your URL and handle below. Leave href as "" to hide
 *  that platform from the site entirely.
 * ─────────────────────────────────────────────────────────────
 */

export interface SocialEntry {
  platform: string;
  handle: string;
  href: string;
  color: string;
  icon: "github" | "linkedin" | "twitter" | "instagram" | "youtube" | "twitch" | "dribbble" | "figma" | "discord" | "devto" | "medium" | "codepen" | "globe";
}

export const socials: SocialEntry[] = [
  {
    platform: "GitHub",
    handle: "",           // e.g. "@alexrivera"
    href: "",             // e.g. "https://github.com/alexrivera"
    color: "#ffffff",
    icon: "github",
  },
  {
    platform: "LinkedIn",
    handle: "",           // e.g. "Alex Rivera"
    href: "",             // e.g. "https://linkedin.com/in/alexrivera"
    color: "#0A66C2",
    icon: "linkedin",
  },
  {
    platform: "Twitter / X",
    handle: "",           // e.g. "@alexrivera"
    href: "",             // e.g. "https://twitter.com/alexrivera"
    color: "#1DA1F2",
    icon: "twitter",
  },
  {
    platform: "Instagram",
    handle: "",           // e.g. "@alexrivera"
    href: "",             // e.g. "https://instagram.com/alexrivera"
    color: "#E1306C",
    icon: "instagram",
  },
  {
    platform: "YouTube",
    handle: "",           // e.g. "@alexrivera"
    href: "",             // e.g. "https://youtube.com/@alexrivera"
    color: "#FF0000",
    icon: "youtube",
  },
  {
    platform: "Twitch",
    handle: "",           // e.g. "alexrivera"
    href: "",             // e.g. "https://twitch.tv/alexrivera"
    color: "#9146FF",
    icon: "twitch",
  },
  {
    platform: "Dribbble",
    handle: "",           // e.g. "alexrivera"
    href: "",             // e.g. "https://dribbble.com/alexrivera"
    color: "#EA4C89",
    icon: "dribbble",
  },
  {
    platform: "Figma",
    handle: "",           // e.g. "@alexrivera"
    href: "",             // e.g. "https://figma.com/@alexrivera"
    color: "#F24E1E",
    icon: "figma",
  },
  {
    platform: "Discord",
    handle: "",           // e.g. "alexrivera#1234" or server invite
    href: "",             // e.g. "https://discord.gg/yourserver"
    color: "#5865F2",
    icon: "discord",
  },
  {
    platform: "Dev.to",
    handle: "",           // e.g. "@alexrivera"
    href: "",             // e.g. "https://dev.to/alexrivera"
    color: "#08090A",
    icon: "devto",
  },
  {
    platform: "Medium",
    handle: "",           // e.g. "@alexrivera"
    href: "",             // e.g. "https://medium.com/@alexrivera"
    color: "#00ab6c",
    icon: "medium",
  },
  {
    platform: "CodePen",
    handle: "",           // e.g. "@alexrivera"
    href: "",             // e.g. "https://codepen.io/alexrivera"
    color: "#ffffff",
    icon: "codepen",
  },
];

/** Only returns entries where href has been filled in */
export const activeSocials = socials.filter((s) => s.href.trim() !== "");
