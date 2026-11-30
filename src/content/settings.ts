import type { SiteSettings, SocialPlatform } from "./types";

// Edit here. Leave a URL as "" until the real profile link is confirmed —
// the site shows a "coming soon" state instead of inventing a link.
export const siteSettings: SiteSettings = {
  name: "The Pop.",
  tagline: "Tested picks for every player.",
  socials: {
    facebook: "https://www.facebook.com/profile.php?id=61595394297764",
    instagram: "https://www.instagram.com/the_poppickleball/",
    "shopee-video": "",
    tiktok: "https://www.tiktok.com/@thepoppickleballclub",
  },
  contactMethod: "",
  disclosureText:
    "Some links are affiliate links; we may earn a commission at no extra cost to you.",
  independenceNote:
    "The Pop. is an independent discovery and editorial site and is not officially affiliated with or endorsed by any marketplace or sports brand.",
  priceStaleAfterDays: 14,
};

export const platformLabels: Record<SocialPlatform, string> = {
  facebook: "Facebook",
  instagram: "Instagram",
  "shopee-video": "Shopee Video",
  tiktok: "TikTok",
};
