export default {
  // SITE_URL is set by the GitHub Pages workflow; defaults to the production URL.
  url: (process.env.SITE_URL || "https://zainzahid.github.io").replace(/\/+$/, ""),
  lang: "en-us",
  title: "Zain Zahid - Software Engineer",
  author: "Zain Zahid",
  menu: [
    { name: "Home", url: "#header" },
    { name: "About", url: "#about" },
    { name: "Experience", url: "#experience" },
    { name: "Skills", url: "#skills" },
    { name: "Projects", url: "#projects" },
    { name: "Education", url: "#education" },
    { name: "Awards", url: "#awards" },
    { name: "Certifications", url: "#certifications" },
    { name: "Contact", url: "#contact" },
  ],
};
