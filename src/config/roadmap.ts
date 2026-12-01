// Customer-facing roadmap, in build order. When an item ships, move it into
// `availableToday` and onto the home page.
export type Stage = "Up next" | "Planned" | "Later";

export const availableToday: string[] = [
  "Your own help centre address, like yourname.productfolder.com",
  "Search across titles and articles that forgives small typos",
  "Collections in your order, with contents lists, breadcrumbs and Previous / Next links",
  "Old links redirect automatically when an article moves",
  "Your colours, logo, header and footer, imported from your website",
  "A rich-text editor with images, callouts and autosave",
  "Private preview, publish, discard changes and unpublish",
  "Invite writers by email, with two-factor sign-in",
  "Take the whole help centre offline and back in one click",
];

export const roadmap: { stage: Stage; title: string; summary: string; points: string[] }[] = [
  {
    stage: "Up next",
    title: "Custom domains",
    summary: "Serve your help centre from your own web address.",
    points: [
      "Your own subdomain, like help.yourcompany.com",
      "Your help centre under a path on your own site, like yourcompany.com/help",
    ],
  },
  {
    stage: "Planned",
    title: "Run more help centres yourself",
    summary: "Create and manage help centres from the console without asking us.",
    points: [
      "Create a new help centre from the console",
      "Switch between several brands from one console",
      "Choose which team members can write on each help centre",
    ],
  },
  {
    stage: "Planned",
    title: "Learn what readers need",
    summary: "See how your articles are doing and help readers faster.",
    points: ["\"Was this helpful?\" feedback on articles", "Ask AI answers from your articles", "Analytics on views and searches"],
  },
  {
    stage: "Later",
    title: "Richer articles",
    summary: "More ways to structure and write your content.",
    points: [
      "Tables, code and video blocks",
      "Collections inside collections",
      "Version history and article authors",
    ],
  },
  {
    stage: "Later",
    title: "More languages and imports",
    summary: "Reach more customers and move in faster.",
    points: ["Help centres in languages other than English", "Import articles from your current help tool"],
  },
];
