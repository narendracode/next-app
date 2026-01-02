/**
 * Global configuration and constants
 * These can be imported from any part of the application
 */

export const siteConfig = {
  name: "Next App",
  description: "A Next.js application built with best practices",
  url: process.env.NEXT_PUBLIC_BASE_URL || "http://localhost:3000",
  ogImage: "/og-image.png",
  links: {
    github: "https://github.com",
    docs: "https://nextjs.org/docs",
  },
} as const;

export const navigationLinks = [
  { name: "Home", href: "/" },
  // Add more navigation links as needed
] as const;
