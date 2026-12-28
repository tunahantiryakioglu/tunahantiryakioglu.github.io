// ─────────────────────────────────────────────────────────────
//  SITE CONTENT
//  Edit this file to update everything on the site.
// ─────────────────────────────────────────────────────────────

window.SITE = {
  profile: {
    name: "Tunahan Tiryakioğlu",
    handle: "tunahan",
    role: "Aspiring Security Engineer",
    focus: ["Application Security", "Cloud Security"],
    bio: "I'm building my path into cybersecurity with a focus on application and cloud security. This site is my public logbook: the projects I build, the CTFs and events I join, and the things I learn along the way.",
    location: "Türkiye",
    email: "ttiryakioglu7428@gmail.com",
    links: {
      github: "https://github.com/tunahantiryakioglu",
      linkedin: "https://www.linkedin.com/in/tunahantiryakioglu",
      tryhackme: "",
      hackthebox: "",
    },
  },

  // tags: use "appsec", "cloud", or anything else — filter buttons are generated automatically
  projects: [],

  // type: "ctf" | "conference" | "workshop" | "bootcamp" | anything else
  events: [],

  // Each post is a Markdown file in /posts. "slug" = file name without .md
  posts: [
    {
      slug: "hello-world",
      title: "Starting my security journey",
      date: "2026-10-27",
      tags: ["notes"],
      summary: "Why I'm focusing on application and cloud security, and what I plan to share here.",
    },
  ],

  certifications: [
    { name: "AWS Certified Cloud Practitioner", issuer: "Amazon Web Services", status: "planned", date: "" },
    { name: "CompTIA Security+", issuer: "CompTIA", status: "planned", date: "" },
  ],

  skills: {
    "Application Security": ["OWASP Top 10", "Burp Suite", "Code review", "SAST / DAST"],
    "Cloud Security": ["AWS IAM", "S3 & network hardening", "Docker", "Kubernetes basics"],
    "Programming": ["Python", "Bash", "JavaScript"],
    "Tooling": ["Linux", "Git", "Nmap", "Wireshark"],
  },
};
