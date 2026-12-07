import avatar from "@/assets/images/isahecam-avatar.webp";

const ASSETS_URL = "https://assets.isahecam.dev";

export const SITE_URL = "https://isahecam.dev";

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
    og: {
      url: `${ASSETS_URL}/images/og-image.jpg`,
      width: 1200,
      height: 630,
    },
  },
} as const;
