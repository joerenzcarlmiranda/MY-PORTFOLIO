// Update this object to personalize the whole portfolio in one place.
const portfolioData = {
  profile: {
    name: "Joerenz Carl Miranda",
    role: "Student Full-Stack Developer Intern",
    tagline:
      "Student full-stack developer currently interning with a startup team while building practical web products across frontend, backend, and database work.",
    about:
      "I am a student developer building practical full-stack experience through hands-on projects, continuous learning, and real team collaboration. As an intern at Outsoar PH, I am strengthening my frontend, backend, and database foundation while learning how development work moves inside a startup environment. I want this portfolio to present who I am now with clarity while still leaving space for the next stage of my growth.",
    contactPitch:
      "I am open to future internships, freelance work, and long-term opportunities where I can keep growing as a full-stack developer and contribute meaningful work to real teams.",
    email: "mirandajoerenz23@gmail.com",
    location: "Philippines",
    availability:
      "Currently building experience through a startup internship and open to future freelance, internship, and full-time opportunities.",
    github: "joerenzcarlmiranda",
    linkedin: "https://www.linkedin.com/in/joerenz-miranda-b5b939371/",
    upwork: "https://www.upwork.com/freelancers/~01f8abf3cec0efadf5",
  },
  highlights: [
    "Student developer with current full-stack internship exposure",
    "Experience growing across frontend, backend, and database work",
    "Portfolio structure designed to expand with future achievements",
  ],
  stats: [
    { label: "Focus", value: "Full-stack web" },
    { label: "Current role", value: "Full-stack intern" },
    {
      label: "Current company",
      value: "Outsoar PH",
      logo: "assets/outsoar_logo.jpg",
      logoAlt: "Outsoar PH logo",
      fallback: "OPH",
    },
    { label: "Work style", value: "Learn, build, improve" },
  ],
  strengths: [
    {
      icon: "layers",
      title: "Full-stack mindset",
      description:
        "I approach development across interface, logic, and data so I can understand how different parts of a product work together.",
    },
    {
      icon: "rocket",
      title: "Startup adaptability",
      description:
        "My internship experience is helping me learn faster, adapt quickly, and contribute with a stronger sense of ownership in real work.",
    },
    {
      icon: "tool",
      title: "Practical learning approach",
      description:
        "I improve by building, testing, and refining real solutions, turning what I study into practical development ability.",
    },
    {
      icon: "growth",
      title: "Growth-focused contribution",
      description:
        "As a student intern, I bring curiosity, discipline, and a strong willingness to grow with every task, project, and team opportunity.",
    },
  ],
  techCategories: [
    {
      title: "Backend & Frameworks",
      description:
        "Server-side tools and application frameworks I use for business logic and full-stack development.",
      items: [
        {
          name: "PHP",
          category: "Language",
          icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/php/php-original.svg",
          fallback: "PHP",
        },
        {
          name: "Laravel",
          category: "Framework",
          icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/laravel/laravel-original.svg",
          fallback: "LVL",
        },
        {
          name: "Filament",
          category: "Admin Toolkit",
          icon: "",
          fallback: "FIL",
        },
        {
          name: "Node.js",
          category: "Runtime",
          icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/nodejs/nodejs-original.svg",
          fallback: "NJS",
        },
        {
          name: "Python",
          category: "Language",
          icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/python/python-original.svg",
          fallback: "PY",
        },
        {
          name: "Django",
          category: "Framework",
          icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/django/django-plain.svg",
          fallback: "DJ",
        },
      ],
    },
    {
      title: "Frontend & Application Development",
      description:
        "Technologies I use for interactive interfaces, modern applications, and product-ready UI work.",
      items: [
        {
          name: "JavaScript",
          category: "Language",
          icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/javascript/javascript-original.svg",
          fallback: "JS",
        },
        {
          name: "React",
          category: "Library",
          icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/react/react-original.svg",
          fallback: "RCT",
        },
        {
          name: "C#",
          category: "Language",
          icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/csharp/csharp-original.svg",
          fallback: "C#",
        },
        {
          name: "ASP.NET",
          category: "Framework",
          icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/dot-net/dot-net-original.svg",
          fallback: "NET",
        },
        {
          name: "Java",
          category: "Language",
          icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/java/java-original.svg",
          fallback: "JV",
        },
        {
          name: "C++",
          category: "Language",
          icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/cplusplus/cplusplus-original.svg",
          fallback: "C++",
        },
      ],
    },
    {
      title: "Databases & Data",
      description:
        "Storage technologies I use across relational systems, app development, and backend workflows.",
      items: [
        {
          name: "MySQL",
          category: "Database",
          icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/mysql/mysql-original-wordmark.svg",
          fallback: "SQL",
        },
        {
          name: "Microsoft SQL Server",
          category: "DBMS",
          icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/microsoftsqlserver/microsoftsqlserver-plain.svg",
          fallback: "MSSQL",
        },
        {
          name: "PostgreSQL",
          category: "Database",
          icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/postgresql/postgresql-original.svg",
          fallback: "PG",
        },
        {
          name: "SQLite",
          category: "Database",
          icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/sqlite/sqlite-original.svg",
          fallback: "SL",
        },
      ],
    },
    {
      title: "Mobile, Desktop & Design",
      description:
        "Cross-platform tools and design software that support product thinking beyond the browser.",
      items: [
        {
          name: "Kotlin",
          category: "Language",
          icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/kotlin/kotlin-original.svg",
          fallback: "KT",
        },
        {
          name: "Flutter",
          category: "Framework",
          icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/flutter/flutter-original.svg",
          fallback: "FLT",
        },
        {
          name: "Figma",
          category: "Design Tool",
          icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/figma/figma-original.svg",
          fallback: "FG",
        },
      ],
    },
    {
      title: "DevOps & Platform Tools",
      description:
        "Tools and environments I use for version control, containers, and development workflows.",
      items: [
        {
          name: "Docker",
          category: "Container Platform",
          icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/docker/docker-original.svg",
          fallback: "DKR",
        },
        {
          name: "GitHub",
          category: "Version Control Platform",
          icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/github/github-original.svg",
          fallback: "GH",
        },
        {
          name: "Linux",
          category: "Operating System",
          icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/linux/linux-original.svg",
          fallback: "LNX",
        },
      ],
    },
    {
      title: "AI & Developer Assistants",
      description:
        "AI tools I use to speed up research, coding, debugging, and day-to-day development workflows.",
      items: [
        {
          name: "ChatGPT / Codex",
          category: "AI coding assistant",
          icon: "https://cdn.simpleicons.org/openai/10A37F",
          fallback: "GPT",
        },
        {
          name: "Amazon Q",
          category: "AI development assistant",
          icon: "assets/amazon-q-badge.svg",
          fallback: "AQ",
        },
        {
          name: "GitHub Copilot",
          category: "AI pair programmer",
          icon: "https://cdn.simpleicons.org/githubcopilot/8957E5",
          fallback: "COP",
        },
      ],
    },
  ],
  skillGroups: [
    {
      title: "Frontend Development",
      description:
        "The frontend skills I use to build responsive interfaces and cleaner user experiences.",
      items: [
        "HTML5",
        "CSS3",
        "JavaScript",
        "Responsive Design",
        "UI Implementation",
        "Accessibility",
      ],
    },
    {
      title: "Workflow & Quality",
      description:
        "The habits and development practices I use to keep work organized, maintainable, and collaboration-ready.",
      items: [
        "Git & GitHub",
        "Version Control",
        "Debugging",
        "Code Refactoring",
        "Cross-browser Testing",
        "Performance Basics",
      ],
    },
    {
      title: "Backend & Problem Solving",
      description:
        "The technical thinking I keep developing for logic, troubleshooting, and full-stack problem solving.",
      items: [
        "Problem Solving",
        "Attention to Detail",
        "Continuous Learning",
        "Backend Thinking",
        "Database Awareness",
        "Documentation",
      ],
    },
    {
      title: "Communication Skills",
      description:
        "The communication habits that help me work better in a team, explain ideas clearly, and grow through feedback.",
      items: [
        "Clear Communication",
        "Team Collaboration",
        "Active Listening",
        "Feedback Receptiveness",
        "Client Readiness",
        "Professional Mindset",
      ],
    },
  ],
  projects: [
    {
      image: "assets/proejct1.png",
      imageAlt: "Preview of the AI Powered Customer Satisfaction and Support System",
      title: "AI Powered Customer Satisfaction And Support System with Data Analytics",
      description:
        "A customer support platform with AI sentiment analysis, chatbot assistance, and predictive analytics for feedback trends.",
      specialFeatures: [
        "AI sentiment analysis for customer feedback",
        "Conversational chatbot support",
        "Predictive analytics for trend monitoring",
      ],
    },
    {
      image: "assets/project2.jpg",
      imageAlt: "Preview of the Portfolio and Resume Generator",
      title: "Portfolio & Resume Generator",
      description:
        "A web application that generates portfolio and resume pages from one profile-driven system.",
      specialFeatures: [
        "Portfolio and resume generation in one platform",
        "Template-based professional layouts",
        "Profile-driven content management",
      ],
    },
    {
      image: "assets/project%203.jpg",
      imageAlt: "Preview of the Alumni Survey and Management System",
      title: "Alumni Survey and Management System",
      description:
        "A dashboard-based alumni platform for surveys, career records, and account management in one organized system.",
      specialFeatures: [
        "Alumni survey submission workflow",
        "Career and job history management",
        "Account and profile maintenance tools",
      ],
    },
    {
      image: "assets/project4.jpg",
      imageAlt: "Preview of the Employee Profile and Records Management System",
      title: "Employee Profile and Records Management System",
      description:
        "An internal company platform for managing employee profiles, organizational records, and directory information through one centralized dashboard.",
      specialFeatures: [
        "Detailed employee profile records",
        "Employee directory and structure control",
        "Log tracking for internal management workflows",
      ],
    },
  ],
  certificates: [
    {
      label: "Certificate of Participation",
      title: "AI and the Future of Work - Transformation and Adaptation",
      source:
        "Don Mariano Marcos Memorial State University, South La Union Campus",
      organization: "College of Graduate Studies",
      date: "April 26, 2025",
      image: "assets/certificate%201.jpg",
      imageAlt: "Certificate of participation for AI and the Future of Work webinar",
      note: "Recognizes participation in a webinar focused on AI, workplace transformation, and adapting to future digital work environments.",
    },
    {
      label: "Certificate of Participation",
      title: "Smarter Decisions with Data: A Guide to Analytics and Mining",
      source:
        "Don Mariano Marcos Memorial State University, South La Union Campus",
      organization: "College of Graduate Studies",
      date: "April 26, 2025",
      image: "assets/certificate%202.jpg",
      imageAlt: "Certificate of participation for analytics and mining webinar",
      note: "Highlights engagement in a data-focused webinar covering analytics, decision-making, and practical data mining concepts.",
    },
  ],
  awards: [
    {
      label: "Academic Excellence Award",
      title: "Dean's List Recognition",
      source: "Pangasinan State University, San Carlos City Campus",
      organization: "First Semester, Academic Year 2023-2024",
      date: "September 20, 2024",
      image: "assets/award%202.jpg",
      imageAlt: "Academic Excellence Award and Dean's List recognition",
      note: "Presented for earning a place on the Dean's List, reflecting strong academic performance and consistency.",
    },
    {
      label: "Certificates of Recognition",
      title: "Multiple First-Place IT Week Competition Awards",
      source: "Pangasinan State University, San Carlos City Campus",
      organization: "Information Technology Governing Organization",
      date: "April 4-5, 2025",
      image: "assets/award%201.jpg",
      imageAlt: "Certificates of recognition for multiple first-place IT Week wins",
      note: "A set of competition recognitions highlighting several first-place finishes across Java and C++, Quiz Bee, and database-related events during IT Week 2025.",
    },
  ],
  timeline: [
    {
      period: "Academic Foundation",
      company: "Pangasinan State University",
      title: "Information Technology Student",
      description:
        "Building a strong academic foundation in programming, systems development, databases, and collaborative project work at PSU while growing into a full-stack development path.",
      logo: "assets/psu_logo.jpg",
      logoAlt: "Pangasinan State University logo",
      fallback: "PSU",
    },
    {
      period: "Public Service Experience",
      company: "Commission on Elections (COMELEC)",
      title: "DESO TSS Technical Support Staff",
      description:
        "Handled technical support responsibilities focused on hardware maintenance, troubleshooting, equipment setup, and keeping devices ready for reliable field and office operations.",
      logo: "assets/comelec_logo.png",
      logoAlt: "Commission on Elections logo",
      fallback: "COM",
    },
    {
      period: "Current Internship",
      company: "Outsoar PH",
      title: "Student Full-Stack Developer Intern",
      description:
        "Currently interning at Outsoar PH, a startup in San Carlos City, Pangasinan that offers web, mobile, and AI software services. This role is helping me grow through practical development work, team collaboration, and real product exposure.",
      logo: "assets/outsoar_logo.jpg",
      logoAlt: "Outsoar PH logo",
      fallback: "OPH",
      link: "https://github.com/outsoarph",
    },
  ],
};

const THEME_STORAGE_KEY = "portfolio-theme";

function escapeHTML(value) {
  return String(value ?? "").replace(/[&<>"']/g, (character) => {
    const map = {
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      '"': "&quot;",
      "'": "&#39;",
    };
    return map[character];
  });
}

function createMetricTile(label, value, options = {}) {
  const logoMarkup = options.logo
    ? `
      <div class="metric-value-wrap">
        <div class="metric-logo-wrap">
          <img
            class="metric-logo"
            src="${escapeHTML(options.logo)}"
            alt="${escapeHTML(options.logoAlt || `${value} logo`)}"
            loading="lazy"
            data-fallback="${escapeHTML(options.fallback || "CO")}"
          />
        </div>
        <strong class="metric-value">${escapeHTML(value)}</strong>
      </div>
    `
    : `<strong class="metric-value">${escapeHTML(value)}</strong>`;

  return `
    <article class="metric-tile">
      <span class="metric-label">${escapeHTML(label)}</span>
      ${logoMarkup}
    </article>
  `;
}

function createTechLogoMarkup(item) {
  if (!item.icon) {
    return `<span class="tech-fallback" aria-hidden="true">${escapeHTML(item.fallback)}</span>`;
  }

  return `
    <img
      class="tech-icon"
      src="${escapeHTML(item.icon)}"
      alt="${escapeHTML(item.name)} logo"
      loading="lazy"
      data-fallback="${escapeHTML(item.fallback)}"
    />
  `;
}

function createStrengthIconMarkup(icon) {
  const iconMarkup = {
    layers: `
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path d="M12 3.75 3.75 8.1 12 12.45 20.25 8.1 12 3.75Zm-6.6 8.55a.75.75 0 0 0-.7 1.32L12 17.55l7.3-3.93a.75.75 0 1 0-.7-1.32L12 15.92 5.4 12.3Zm0 4.2a.75.75 0 1 0-.7 1.32L12 21.75l7.3-3.93a.75.75 0 1 0-.7-1.32L12 20.12 5.4 16.5Z" fill="currentColor"/>
      </svg>
    `,
    rocket: `
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path d="M14.87 3.41c2.4-.33 4.3 1.57 3.97 3.97-.38 2.72-1.64 5.24-3.61 7.21l-1.43 1.43-5.57-5.57 1.43-1.43c1.97-1.97 4.49-3.23 7.21-3.61ZM7.7 11.36 12.64 16.3l-1.53 1.53a3 3 0 0 1-1.63.84l-3.52.59a.75.75 0 0 1-.86-.86l.59-3.52a3 3 0 0 1 .84-1.63l1.17-1.17Zm8.6-5.12a1.13 1.13 0 1 0 0 2.26 1.13 1.13 0 0 0 0-2.26Z" fill="currentColor"/>
      </svg>
    `,
    tool: `
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path d="M14.08 4.52a4.5 4.5 0 0 0 5.4 5.4l-8.82 8.82a2.25 2.25 0 1 1-3.18-3.18l8.82-8.82a4.5 4.5 0 0 0-5.4-5.4.75.75 0 0 0-.4 1.27l2.08 2.08-2.47 2.47-2.08-2.08a.75.75 0 0 0-1.27.4 4.5 4.5 0 0 0 5.4 5.4l-4.36 4.36a3.75 3.75 0 1 0 5.3 5.3l4.36-4.36a4.5 4.5 0 0 0 5.4 5.4.75.75 0 0 0 .4-1.27l-2.08-2.08 2.47-2.47 2.08 2.08a.75.75 0 0 0 1.27-.4 4.5 4.5 0 0 0-5.4-5.4l4.36-4.36a3.75 3.75 0 1 0-5.3-5.3l-4.36 4.36a4.5 4.5 0 0 0-5.4-5.4.75.75 0 0 0-.4 1.27l2.08 2.08-2.47 2.47-2.08-2.08a.75.75 0 0 0-1.27.4 4.5 4.5 0 0 0 5.4 5.4Z" fill="currentColor"/>
      </svg>
    `,
    growth: `
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path d="M6.75 19.5A3.75 3.75 0 0 1 3 15.75V8.25A3.75 3.75 0 0 1 6.75 4.5h4.5A3.75 3.75 0 0 1 15 8.25v1.19l4.72-4.72a.75.75 0 1 1 1.06 1.06L16.06 10.5h1.19A3.75 3.75 0 0 1 21 14.25v1.5a3.75 3.75 0 0 1-3.75 3.75h-10.5Zm0-13.5A2.25 2.25 0 0 0 4.5 8.25v7.5A2.25 2.25 0 0 0 6.75 18h10.5a2.25 2.25 0 0 0 2.25-2.25v-1.5A2.25 2.25 0 0 0 17.25 12H13.5V8.25A2.25 2.25 0 0 0 11.25 6h-4.5Z" fill="currentColor"/>
      </svg>
    `,
  };

  return `
    <span class="strength-icon" aria-hidden="true">
      ${iconMarkup[icon] || iconMarkup.layers}
    </span>
  `;
}

function createTimelineLogoMarkup(item) {
  if (!item.logo) {
    return "";
  }

  return `
    <div class="timeline-logo-wrap">
      <img
        class="timeline-logo"
        src="${escapeHTML(item.logo)}"
        alt="${escapeHTML(item.logoAlt || `${item.company || item.title} logo`)}"
        loading="lazy"
        data-fallback="${escapeHTML(item.fallback || "CO")}"
      />
    </div>
  `;
}

function getStoredTheme() {
  try {
    return localStorage.getItem(THEME_STORAGE_KEY);
  } catch (error) {
    return null;
  }
}

function getPreferredTheme() {
  const storedTheme = getStoredTheme();

  if (storedTheme === "light" || storedTheme === "dark") {
    return storedTheme;
  }

  return window.matchMedia &&
    window.matchMedia("(prefers-color-scheme: dark)").matches
    ? "dark"
    : "light";
}

function applyTheme(theme) {
  const resolvedTheme = theme === "dark" ? "dark" : "light";
  const toggle = document.getElementById("theme-toggle");
  const isDark = resolvedTheme === "dark";

  document.documentElement.dataset.theme = resolvedTheme;

  if (!toggle) {
    return;
  }

  toggle.setAttribute("aria-pressed", String(isDark));
  toggle.setAttribute(
    "aria-label",
    isDark ? "Switch to light mode" : "Switch to dark mode",
  );
  toggle.title = isDark ? "Switch to light mode" : "Switch to dark mode";
}

function setupThemeToggle() {
  const toggle = document.getElementById("theme-toggle");

  if (!toggle) {
    return;
  }

  applyTheme(document.documentElement.dataset.theme || getPreferredTheme());

  toggle.addEventListener("click", () => {
    const nextTheme =
      document.documentElement.dataset.theme === "dark" ? "light" : "dark";

    applyTheme(nextTheme);

    try {
      localStorage.setItem(THEME_STORAGE_KEY, nextTheme);
    } catch (error) {
      // Ignore storage failures and keep the current session theme.
    }
  });

  if (!window.matchMedia || getStoredTheme()) {
    return;
  }

  const mediaQuery = window.matchMedia("(prefers-color-scheme: dark)");
  const updateSystemTheme = (event) => applyTheme(event.matches ? "dark" : "light");

  if (typeof mediaQuery.addEventListener === "function") {
    mediaQuery.addEventListener("change", updateSystemTheme);
  } else if (typeof mediaQuery.addListener === "function") {
    mediaQuery.addListener(updateSystemTheme);
  }
}

function renderProfile() {
  const { profile, highlights, stats } = portfolioData;
  const githubUrl = `https://github.com/${profile.github}`;
  const avatarUrl = `${githubUrl}.png?size=240`;

  document.title = `${profile.name} | ${profile.role}`;
  document.getElementById("hero-title").textContent = profile.name;
  document.getElementById("hero-tagline").textContent = profile.tagline;
  document.getElementById("brand-name").textContent = profile.name;
  document.getElementById("profile-name").textContent = profile.name;
  document.getElementById("profile-role").textContent = profile.role;
  document.getElementById("profile-location").textContent = profile.location;
  document.getElementById("availability-note").textContent = profile.availability;
  document.getElementById("about-summary").textContent = profile.about;
  document.getElementById("contact-summary").textContent = profile.contactPitch;
  document.getElementById("footer-name").textContent = profile.name;
  document.getElementById("year").textContent = new Date().getFullYear();

  document.getElementById("brand-avatar").src = `${githubUrl}.png?size=120`;

  const avatar = document.getElementById("profile-avatar");
  avatar.src = avatarUrl;

  const githubInlineLink = document.getElementById("github-inline-link");
  githubInlineLink.href = githubUrl;
  githubInlineLink.textContent = `github.com/${profile.github}`;

  const contactEmail = document.getElementById("contact-email");
  contactEmail.href = `mailto:${profile.email}`;
  document.getElementById("contact-email-value").textContent =
    "Send me an email";

  const contactGithub = document.getElementById("contact-github");
  contactGithub.href = githubUrl;
  document.getElementById("contact-github-value").textContent =
    "View my GitHub profile";

  const contactLinkedin = document.getElementById("contact-linkedin");
  contactLinkedin.href = profile.linkedin;
  document.getElementById("contact-linkedin-value").textContent =
    "Connect with me on LinkedIn";

  const contactUpwork = document.getElementById("contact-upwork");
  contactUpwork.href = profile.upwork;
  document.getElementById("contact-upwork-value").textContent =
    "Hire me on Upwork";

  document.getElementById("github-calendar").src =
    `https://ghchart.rshah.org/1f8a78/${encodeURIComponent(profile.github)}`;

  const profileEmail = document.getElementById("profile-email");
  profileEmail.href = `mailto:${profile.email}`;
  profileEmail.textContent = profile.email;

  const profileGithub = document.getElementById("profile-github");
  profileGithub.href = githubUrl;
  profileGithub.textContent = `github.com/${profile.github}`;

  document.getElementById("hero-points").innerHTML = highlights
    .map((item) => `<li>${escapeHTML(item)}</li>`)
    .join("");

  document.getElementById("profile-stats").innerHTML = stats
    .map((item) => createMetricTile(item.label, item.value, item))
    .join("");

  const replaceMetricLogo = (image) => {
    const wrapper = image.parentElement;

    if (!wrapper) {
      return;
    }

    const fallback = document.createElement("span");
    fallback.className = "metric-logo-fallback";
    fallback.setAttribute("aria-hidden", "true");
    fallback.textContent = image.dataset.fallback || "CO";
    wrapper.replaceChildren(fallback);
  };

  document.querySelectorAll(".metric-logo").forEach((image) => {
    image.addEventListener("error", () => replaceMetricLogo(image));

    if (image.complete && image.naturalWidth === 0) {
      replaceMetricLogo(image);
    }
  });
}

function renderStrengths() {
  const container = document.getElementById("strength-grid");
  container.innerHTML = portfolioData.strengths
    .map(
      (item) => `
        <article class="strength-item">
          ${createStrengthIconMarkup(item.icon)}
          <h3>${escapeHTML(item.title)}</h3>
          <p>${escapeHTML(item.description)}</p>
        </article>
      `,
    )
    .join("");
}

function renderTechStack() {
  const container = document.getElementById("stack-categories");
  container.innerHTML = portfolioData.techCategories
    .map(
      (group) => `
        <article class="stack-category reveal">
          <div class="stack-category-header">
            <h3>${escapeHTML(group.title)}</h3>
            <p>${escapeHTML(group.description)}</p>
          </div>
          <div class="tech-grid">
            ${group.items
              .map(
                (item) => `
                  <article class="tech-card">
                    <div class="tech-icon-wrap">
                      ${createTechLogoMarkup(item)}
                    </div>
                    <div class="tech-copy">
                      <strong>${escapeHTML(item.name)}</strong>
                      <span>${escapeHTML(item.category)}</span>
                    </div>
                  </article>
                `,
              )
              .join("")}
          </div>
        </article>
      `,
    )
    .join("");

  const replaceWithFallback = (image) => {
    const fallback = document.createElement("span");
    fallback.className = "tech-fallback";
    fallback.setAttribute("aria-hidden", "true");
    fallback.textContent = image.dataset.fallback || "DEV";
    image.replaceWith(fallback);
  };

  document.querySelectorAll(".tech-icon").forEach((image) => {
    image.addEventListener("error", () => replaceWithFallback(image));

    if (image.complete && image.naturalWidth === 0) {
      replaceWithFallback(image);
    }
  });
}

function renderSkillGroups() {
  const container = document.getElementById("skill-groups");
  container.innerHTML = portfolioData.skillGroups
    .map(
      (group) => `
        <article class="skill-group reveal">
          <h3>${escapeHTML(group.title)}</h3>
          <p>${escapeHTML(group.description)}</p>
          <div class="skill-list">
            ${group.items
              .map((item) => `<span class="skill-pill">${escapeHTML(item)}</span>`)
              .join("")}
          </div>
        </article>
      `,
    )
    .join("");
}

function renderProjects() {
  const container = document.getElementById("project-grid");
  container.innerHTML = portfolioData.projects
    .map(
      (project) => `
        <article class="project-card reveal">
          <div class="project-media">
            <img
              class="project-image"
              src="${escapeHTML(project.image || "")}"
              alt="${escapeHTML(project.imageAlt || project.title)}"
              loading="lazy"
            />
          </div>
          <div class="project-body">
            <div class="project-copy">
              <h3>${escapeHTML(project.title)}</h3>
              <p>${escapeHTML(project.description)}</p>
            </div>
            <div class="project-feature-box">
              <span class="project-feature-label">Special Features</span>
              <ul class="project-feature-list">
                ${project.specialFeatures
                  .map((item) => `<li>${escapeHTML(item)}</li>`)
                  .join("")}
              </ul>
            </div>
          </div>
        </article>
      `,
    )
    .join("");
}

function renderCredentialList(id, items) {
  const container = document.getElementById(id);
  container.innerHTML = items
    .map(
      (item) => `
        <article class="credential-item">
          <div class="credential-media">
            <img
              class="credential-image"
              src="${escapeHTML(item.image || "")}"
              alt="${escapeHTML(item.imageAlt || item.title)}"
              loading="lazy"
            />
          </div>
          <div class="credential-copy">
            <span class="credential-label">${escapeHTML(item.label || "Credential")}</span>
            <h3>${escapeHTML(item.title)}</h3>
            <p class="credential-source">${escapeHTML(item.source)}</p>
            <p class="credential-note">${escapeHTML(item.note)}</p>
            <div class="credential-meta">
              ${
                item.organization
                  ? `<span>${escapeHTML(item.organization)}</span>`
                  : ""
              }
              ${
                item.date
                  ? `<span>${escapeHTML(item.date)}</span>`
                  : ""
              }
            </div>
          </div>
        </article>
      `,
    )
    .join("");
}

function renderTimeline() {
  const container = document.getElementById("timeline");
  container.innerHTML = portfolioData.timeline
    .map(
      (item) => `
        <article class="timeline-item reveal">
          <span class="timeline-period">${escapeHTML(item.period)}</span>
          <div class="timeline-head">
            ${createTimelineLogoMarkup(item)}
            <div class="timeline-copy">
              ${item.company ? `<span class="timeline-company">${escapeHTML(item.company)}</span>` : ""}
              <h3>${escapeHTML(item.title)}</h3>
            </div>
          </div>
          <p>${escapeHTML(item.description)}</p>
          ${
            item.link
              ? `<a class="text-link" href="${escapeHTML(item.link)}" target="_blank" rel="noreferrer">View Company</a>`
              : ""
          }
        </article>
      `,
    )
    .join("");

  const replaceTimelineLogo = (image) => {
    const wrapper = image.parentElement;

    if (!wrapper) {
      return;
    }

    const fallback = document.createElement("span");
    fallback.className = "timeline-logo-fallback";
    fallback.setAttribute("aria-hidden", "true");
    fallback.textContent = image.dataset.fallback || "CO";
    wrapper.replaceChildren(fallback);
  };

  document.querySelectorAll(".timeline-logo").forEach((image) => {
    image.addEventListener("error", () => replaceTimelineLogo(image));

    if (image.complete && image.naturalWidth === 0) {
      replaceTimelineLogo(image);
    }
  });
}

function renderRepoFallback() {
  const container = document.getElementById("repo-grid");
  container.innerHTML = portfolioData.projects
    .map(
      (project) => `
        <article class="repo-card reveal">
          <header>
            <div>
              <span class="repo-badge">Placeholder</span>
              <h3>${escapeHTML(project.title)}</h3>
            </div>
          </header>
          <p>
            Connect your public repositories to replace this sample card with
            real GitHub data automatically.
          </p>
          <div class="repo-meta">
            <span>Type<strong>Repository</strong></span>
            <span>Source<strong>GitHub API</strong></span>
            <span>Status<strong>Ready</strong></span>
          </div>
          <div class="repo-footer">
            <a class="text-link" href="#projects">Update Portfolio Content</a>
          </div>
        </article>
      `,
    )
    .join("");
}

function renderRepositories(repositories) {
  const container = document.getElementById("repo-grid");
  const ownedRepositories = repositories
    .filter((repository) => !repository.fork)
    .slice(0, 6);

  if (!ownedRepositories.length) {
    renderRepoFallback();
    return;
  }

  container.innerHTML = ownedRepositories
    .map((repository) => {
      const language = repository.language || "Not specified";
      const updated = new Date(repository.updated_at).toLocaleDateString(undefined, {
        year: "numeric",
        month: "short",
        day: "numeric",
      });

      return `
        <article class="repo-card reveal">
          <header>
            <div>
              <span class="repo-badge">Repository</span>
              <h3>${escapeHTML(repository.name)}</h3>
            </div>
          </header>
          <p>
            ${escapeHTML(
              repository.description ||
                "Add a clearer repository description on GitHub to make this card stronger.",
            )}
          </p>
          <div class="repo-meta">
            <span>Language<strong>${escapeHTML(language)}</strong></span>
            <span>Stars<strong>${escapeHTML(repository.stargazers_count)}</strong></span>
            <span>Updated<strong>${escapeHTML(updated)}</strong></span>
          </div>
          <div class="repo-footer">
            <a class="text-link" href="${escapeHTML(repository.html_url)}" target="_blank" rel="noreferrer">
              Open Repository
            </a>
            ${
              repository.homepage
                ? `<a class="text-link" href="${escapeHTML(repository.homepage)}" target="_blank" rel="noreferrer">Live Site</a>`
                : ""
            }
          </div>
        </article>
      `;
    })
    .join("");
}

function updateRevealTargets() {
  if (!("IntersectionObserver" in window)) {
    document.querySelectorAll(".reveal").forEach((element) => {
      element.classList.add("is-visible");
    });
    return;
  }

  const observer = new IntersectionObserver(
    (entries, currentObserver) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) {
          return;
        }

        entry.target.classList.add("is-visible");
        currentObserver.unobserve(entry.target);
      });
    },
    {
      threshold: 0.14,
    },
  );

  document.querySelectorAll(".reveal:not(.is-visible)").forEach((element) => {
    observer.observe(element);
  });
}

function setupNavigation() {
  const toggle = document.querySelector(".nav-toggle");
  const nav = document.getElementById("site-nav");

  toggle.addEventListener("click", () => {
    const expanded = toggle.getAttribute("aria-expanded") === "true";
    toggle.setAttribute("aria-expanded", String(!expanded));
    nav.classList.toggle("is-open", !expanded);
  });

  nav.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      toggle.setAttribute("aria-expanded", "false");
      nav.classList.remove("is-open");
    });
  });
}

async function loadGitHubData() {
  const username = portfolioData.profile.github;
  const headers = {
    Accept: "application/vnd.github+json",
  };

  const githubMetrics = document.getElementById("github-metrics");
  const githubProfileCopy = document.getElementById("github-profile-copy");

  try {
    const [profileResponse, repositoriesResponse] = await Promise.all([
      fetch(`https://api.github.com/users/${encodeURIComponent(username)}`, {
        headers,
      }),
      fetch(
        `https://api.github.com/users/${encodeURIComponent(username)}/repos?sort=updated&per_page=6&type=owner`,
        {
          headers,
        },
      ),
    ]);

    if (!profileResponse.ok || !repositoriesResponse.ok) {
      throw new Error("Unable to load GitHub data.");
    }

    const profile = await profileResponse.json();
    const repositories = await repositoriesResponse.json();

    githubProfileCopy.textContent =
      profile.bio ||
      "Public GitHub profile loaded successfully. Add a profile bio on GitHub to make this section even stronger.";

    githubMetrics.innerHTML = [
      createMetricTile("Public repos", profile.public_repos ?? 0),
      createMetricTile("Followers", profile.followers ?? 0),
      createMetricTile("Following", profile.following ?? 0),
    ].join("");

    if (profile.avatar_url) {
      document.getElementById("brand-avatar").src = profile.avatar_url;
      document.getElementById("profile-avatar").src = profile.avatar_url;
    }

    if (profile.name) {
      document.getElementById("brand-name").textContent = profile.name;
      document.getElementById("hero-title").textContent = profile.name;
      document.getElementById("profile-name").textContent = profile.name;
    }

    if (profile.location) {
      document.getElementById("profile-location").textContent = profile.location;
    }

    renderRepositories(repositories);
  } catch (error) {
    githubProfileCopy.textContent =
      `GitHub profile data could not be loaded right now, but the section is already prepared. Confirm that "${username}" is the correct username in script.js if you want to connect a different account.`;

    githubMetrics.innerHTML = [
      createMetricTile("Profile", `@${username}`),
      createMetricTile("Status", "Ready to connect"),
      createMetricTile("Data", "Public only"),
    ].join("");

    renderRepoFallback();
  }

  updateRevealTargets();
}

function initializePortfolio() {
  setupThemeToggle();
  renderProfile();
  renderStrengths();
  renderTechStack();
  renderSkillGroups();
  renderProjects();
  renderCredentialList("certificate-list", portfolioData.certificates);
  renderCredentialList("awards-list", portfolioData.awards);
  renderTimeline();
  renderRepoFallback();
  setupNavigation();
  updateRevealTargets();
  loadGitHubData();
}

document.addEventListener("DOMContentLoaded", initializePortfolio);
