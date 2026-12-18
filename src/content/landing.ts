import { ROUTES } from "@/constants/routes";

export const LANDING_CONTENT = {
  nav: {
    logoLabel: "Home",
    links: [
      { label: "Nav 1", href: ROUTES.home },
      { label: "Nav 2", href: ROUTES.home },
      { label: "Nav 3", href: ROUTES.home },
      { label: "Nav 4", href: ROUTES.home },
    ],
    signIn: { label: "Sign In", href: ROUTES.signIn },
    cta: { label: "Join as a Creator", href: ROUTES.signIn },
  },
  hero: {
    eyebrow: "PLACEHOLDER EYEBROW TEXT",
    headline: "Lo-Fi Dummy Headline Goes Here",
    description:
      "Placeholder supporting copy for the dummy landing page. This text stands in for real messaging until content is finalized.",
    primaryCta: { label: "Get Started", href: ROUTES.signIn },
    secondaryCta: { label: "Learn More", href: ROUTES.home },
    imageLabel: "IMAGE PLACEHOLDER",
  },
} as const;
