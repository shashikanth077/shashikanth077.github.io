/**
 * Platform identity, shared by the shell's Header, MobileMenu, and Footer.
 *
 * Mirrors src/constants.js in the portfolio (siteConfig.fullName, socialLinks)
 * rather than importing it — the portfolio is a separate Next.js app outside
 * this workspace, so there is nothing to import from. Keeping the values here
 * in one place is the same pattern applied one repo boundary over.
 */

export const brand = {
  /** The platform's own name — distinct from "Shashikanth H R", the person. */
  productName: "ToolNest",
  productIcon: "🧰",
  authorName: "Shashikanth Hosur Ramegowda",
  authorShortName: "Shashikanth H R",
  authorRole: "Senior Full-Stack & AI Engineer",
  portfolioUrl: "https://shashikant-hr.me/",
  githubUrl: "https://github.com/shashikanth077",
  linkedinUrl: "https://www.linkedin.com/in/shashikanth-hr/",
};
