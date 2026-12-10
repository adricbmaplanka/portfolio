export const FEATURED_PROJECT = {
  title: "Autocater",
  status: "Beta",
  company: "Sentinaltech",
  role: "Founder & Sole Developer",
  description:
    "Job applications ask for the same details over and over. I built a Chrome extension that fills those forms in one click and keeps applications, interviews, and offers in one tracker.",
  link: {
    label: "Visit Autocater",
    href: "https://autocater.app/",
  },
  demo: {
    src: "/projects/autocater/autocater-autofill-demo.webm",
    type: "video/webm",
    poster: "/projects/autocater/autocater-autofill-before-after.png",
    label:
      "Autocater demo: the Chrome extension autofills a job application form in one click (22 seconds)",
  },
  build: {
    heading: "How I built it",
    description:
      "I built form adapters to handle different job application layouts. Autocater fills forms from a profile stored on the user’s device, so core autofill works offline.",
  },
  tags: ["Manifest V3", "JavaScript", "Cloudflare Workers"],
};
