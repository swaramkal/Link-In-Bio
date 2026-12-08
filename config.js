/* ============================================================
   SINGLE CONFIG FILE – edit everything here, nothing else.
   ============================================================ */
window.SITE_CONFIG = {
  settings: {
    // Your public email. Leave "" until you add it – the Email card
    // shows "Email coming soon" and is not clickable while empty.
    email: "",
    // Used by the "Copy link" button.
    siteUrl: "https://swaramkal.web.app/"
  },

  profile: {
    name: "Swaramkal Kintali",
    username: "@swaram888",
    role: "BCA Student | Web Developer | Digital Creator",
    intro: "Exploring technology, building digital experiences, and turning ideas into reality.",
    photo: "assets/profile.jpg",   // put your square photo here (min 400×400)
    initials: "SK",                // shown if the photo is missing
    status: "Available for new projects"
  },

  links: [
    { icon: "instagram", label: "Instagram", desc: "Follow my personal journey.",
      href: "https://www.instagram.com/swaram888/" },
    { icon: "linkedin", label: "LinkedIn", desc: "Connect professionally.",
      href: "https://www.linkedin.com/in/swaramkal-kintali/" },
    { icon: "github", label: "GitHub", desc: "Explore my projects and code.",
      href: "https://github.com/swaramkal" },
    { icon: "mail", label: "Email", desc: "Get in touch with me.",
      href: "mailto:", type: "email" }
  ],

  business: {
    heading: "MY BUSINESS",
    text: "Building brands and creating digital experiences with ADZUMEX.",
    links: [
      { icon: "globe", label: "ADZUMEX Website", desc: "Explore our digital marketing agency.",
        href: "https://adzumex.web.app/" },
      { icon: "instagram", label: "ADZUMEX Instagram", desc: "Discover ADZUMEX updates and creative work.",
        href: "https://www.instagram.com/adzumex.digital/" }
    ]
  }
};
