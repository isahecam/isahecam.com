import avatar from "@/assets/images/isahecam-avatar.webp";

export const SITE_URL = "https://isahecam.com";

export const SITE_INFO = {
  displayName: "Brandon Hernández",
  username: "isahecam",
  url: SITE_URL,
  jobTitle: "Full Stack Developer",
  location: {
    locality: "Puebla",
    country: "MX",
    display: "Puebla, Mexico",
  },
  images: {
    avatar,
  },
} as const;
