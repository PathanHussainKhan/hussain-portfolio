/**
 * ============================================================================
 * PATHAN HUSSAIN KHAN - PERSONAL PORTFOLIO
 * Main JavaScript File (Clean, Vanilla JS - No external frameworks)
 * ============================================================================
 * 
 * QUICK EDIT GUIDE:
 * To update any text, links, projects, skills, or achievements, simply edit
 * the `PORTFOLIO_DATA` object below. All changes will automatically reflect
 * on your live website without needing to touch any HTML!
 * 
 * Look for any text marked with "REPLACE_WITH_" to personalize your links.
 * ============================================================================
 */

const PORTFOLIO_DATA = {
  // --------------------------------------------------------------------------
  // 1. Personal & Hero Information
  // --------------------------------------------------------------------------
  personal: {
    name: "Pathan Hussain Khan",
    role: "Aspiring Software Engineer",
    taglineFull: "CSE (AI) Student | Python & Full-Stack Web Developer",
    // Strings cycled in the Hero typing animation
    typingStrings: [
      "CSE (AI) Student",
      "Python & Full-Stack Web Developer",
      "Problem Solver & Tech Enthusiast"
    ],
    heroIntro: "Computer Science & Engineering (Artificial Intelligence) undergraduate with hands-on experience building full-stack web applications using Python, Flask, and MySQL, seeking a Software Engineer role.",
    resumeUrl: "assets/resume.pdf",
    avatarUrl: "assets/avatar.svg",
    socials: {
      github: "https://github.com/PathanHussainKhan",
      linkedin: "https://linkedin.com/in/pathan-hussain-khan",
      email: "https://mail.google.com/mail/?view=cm&fs=1&to=23jrla43c0@gmail.com",
      hackerrank: "https://www.hackerrank.com/profile/23jr1a43c0",
      leetcode: "https://leetcode.com/u/Pathan_Hussain_Khan_23/"
    }
  },

  // --------------------------------------------------------------------------
  // 2. About Me & Quick Facts
  // --------------------------------------------------------------------------
  about: {
    paragraphs: [
      "I am an enthusiastic Computer Science & Engineering undergraduate specializing in Artificial Intelligence with a passion for problem solving, quick learning, and teamwork. I thrive in collaborative environments where I can build impactful products and continuously sharpen my technical acumen.",
      "My core focus is on writing clean, well-documented code and engineering practical software solutions that solve real-world problems. Whether designing intuitive user interfaces, structuring relational databases, or orchestrating backend APIs with Python and Flask, I am committed to building robust and performant software."
    ],
    quickFacts: [
      {
        icon: "fa-solid fa-location-dot",
        label: "Location",
        value: "Guntur, Andhra Pradesh"
      },
      {
        icon: "fa-solid fa-language",
        label: "Languages",
        value: "Telugu, English, Hindi"
      },
      {
        icon: "fa-solid fa-heart",
        label: "Hobbies",
        value: "Cricket, exploring new technologies"
      }
    ]
  },

  // --------------------------------------------------------------------------
  // 3. Education Timeline
  // --------------------------------------------------------------------------
  education: [
    {
      degree: "B.Tech CSE (Artificial Intelligence)",
      institution: "KKR & KSR Institute of Technology and Sciences, Guntur",
      period: "2023 - 2027",
      grade: "CGPA 8.20",
      status: "Currently Pursuing"
    },
    {
      degree: "Intermediate (MPC)",
      institution: "P.B.N College, Ponnur",
      period: "2021 - 2023",
      grade: "95%",
      status: "Completed"
    },
    {
      degree: "SSC",
      institution: "Z.P.H School, Chintalapudi",
      period: "2016 - 2021",
      grade: "95%",
      status: "Completed"
    }
  ],

  // --------------------------------------------------------------------------
  // 4. Technical Skills (Grouped Categories)
  // --------------------------------------------------------------------------
  skills: [
    {
      category: "Programming Languages",
      icon: "fa-solid fa-code",
      items: ["Python", "Java"]
    },
    {
      category: "Frameworks",
      icon: "fa-solid fa-layer-group",
      items: ["Flask"]
    },
    {
      category: "Web Technologies",
      icon: "fa-solid fa-globe",
      items: ["HTML", "CSS", "JavaScript"]
    },
    {
      category: "Databases",
      icon: "fa-solid fa-database",
      items: ["MySQL"]
    },
    {
      category: "Tools & Platforms",
      icon: "fa-solid fa-toolbox",
      items: ["Git", "GitHub", "Visual Studio Code", "Google Colab"]
    }
  ],

  // --------------------------------------------------------------------------
  // 5. Featured Projects
  // --------------------------------------------------------------------------
  projects: [
    {
      title: "PrepAI AI Interview Preparation System",
      tech: ["Python", "Flask", "MySQL", "HTML", "CSS", "JavaScript", "Gemini API"],
      bullets: [
        "Full-stack AI-powered interview platform that generates personalized technical and behavioral questions based on job role, interview type, and experience level.",
        "AI-based answer evaluation with scores and feedback on technical accuracy, communication clarity, and problem-solving ability.",
        "User authentication, interview history tracking, analytics dashboard, and REST APIs, using MySQL for data storage."
      ],
      githubUrl: "https://github.com/PathanHussainKhan/ai-based-interview-preparation",
      liveDemoUrl: "https://ai-based-interview-preparation-1-s5xc.onrender.com/"
    },
    {
      title: "Student Management System",
      tech: ["Python", "Flask", "HTML", "CSS", "MySQL"],
      bullets: [
        "Full-stack web app to streamline academic record management.",
        "CRUD functionality so administrators can add, search, update, and delete student records.",
        "Efficient database queries and Flask routes integrated with MySQL."
      ],
      githubUrl: "https://github.com/PathanHussainKhan/student-management-system"
    }
  ],

  // --------------------------------------------------------------------------
  // 6. Internship Experience
  // --------------------------------------------------------------------------
  internships: [
    {
      role: "Artificial Intelligence and Machine Learning Virtual Internship",
      company: "SmartBridge Educational Services Pvt. Ltd. in collaboration with APSCHE",
      period: "August 2026",
      duration: "2 Months (120 Hours)",
      certificateId: "VIP-AIML-2026-8355",
      certificateUrl: "assets/internship-certificate.pdf",
      issueDate: "August 29, 2026",
      bullets: [
        "Gained foundational knowledge of AI and Machine Learning concepts.",
        "Learned AI/ML techniques and their applications in real-world scenarios.",
        "Developed an understanding of how AI and ML can be applied to solve problems."
      ]
    }
  ],

  // --------------------------------------------------------------------------
  // 7. Certifications
  // --------------------------------------------------------------------------
  certifications: [
    {
      title: "Programming in Java (Elite Certificate)",
      issuer: "NPTEL, IIT Kharagpur (Roll No: NPTEL24CS105S566600058)",
      date: "July-October 2024",
      icon: "fa-brands fa-java",
      credentialUrl: "https://nptel.ac.in/noc/Ecertificate/?q=NPTEL24CS105S566600058",
      certificateImage: "assets/nptel-java-certificate.jpg"
    },
    {
      title: "Artificial Intelligence Fundamentals",
      issuer: "IBM SkillsBuild",
      date: "January 26, 2026",
      icon: "fa-solid fa-brain",
      credentialUrl: "https://www.credly.com/badges/1a742f1c-8887-42b3-9ac5-b258b9222f21",
      certificateImage: "assets/ibm-ai-certificate.png"
    },
    {
      title: "Python Essentials 1",
      issuer: "Cisco Networking Academy & OpenEDG Python Institute",
      date: "July 20, 2026",
      icon: "fa-brands fa-python",
      credentialUrl: "https://www.credly.com/badges/98c56f49-c772-4747-9435-c53244701c45",
      certificateImage: "assets/cisco-python-certificate.pdf"
    }
  ],

  // --------------------------------------------------------------------------
  // 8. Achievements & Badges
  // --------------------------------------------------------------------------
  achievements: [
    {
      title: "2-star SQL Badge",
      platform: "HackerRank",
      description: "Demonstrated SQL proficiency, relational query optimization, and complex joins.",
      icon: "fa-solid fa-star",
      profileUrl: "https://www.hackerrank.com/profile/23jr1a43c0",
      actionText: "HackerRank Profile"
    },
    {
      title: "LeetCode 50 Days Badge",
      platform: "LeetCode",
      description: "Consistent problem solving streak covering data structures and algorithms.",
      icon: "fa-solid fa-calendar-check",
      profileUrl: "https://leetcode.com/u/Pathan_Hussain_Khan_23/",
      actionText: "LeetCode Profile"
    },
    {
      title: "LeetCode October 2026 Badge",
      platform: "LeetCode",
      description: "Monthly challenge completion badge demonstrating coding consistency.",
      icon: "fa-solid fa-medal",
      profileUrl: "https://leetcode.com/u/Pathan_Hussain_Khan_23/",
      actionText: "LeetCode Profile"
    }
  ],

  // --------------------------------------------------------------------------
  // 9. Contact Information & Formspree Endpoint
  // --------------------------------------------------------------------------
  contact: {
    // Replace with your Formspree form ID (e.g., https://formspree.io/f/xyzabwqr)
    formspreeEndpoint: "https://formspree.io/f/mdegnaze",
    email: "23jrla43c0@gmail.com",
    phone: "+91-9959099925",
    location: "Guntur, Andhra Pradesh",
    socials: {
      github: "https://github.com/PathanHussainKhan",
      linkedin: "https://linkedin.com/in/pathan-hussain-khan",
      email: "https://mail.google.com/mail/?view=cm&fs=1&to=23jrla43c0@gmail.com",
      hackerrank: "https://www.hackerrank.com/profile/23jr1a43c0",
      leetcode: "https://leetcode.com/u/Pathan_Hussain_Khan_23/"
    },
    copyright: "© 2026 Pathan Hussain Khan. All rights reserved."
  },

  // --------------------------------------------------------------------------
  // 10. Dynamic GitHub REST API & Contribution Settings
  // --------------------------------------------------------------------------
  github: {
    username: "PathanHussainKhan",
    reposEndpoint: "https://api.github.com/users/PathanHussainKhan/repos?sort=updated&per_page=6",
    profileUrl: "https://github.com/PathanHussainKhan",
    cacheDurationMinutes: 15
  },

  // --------------------------------------------------------------------------
  // 11. Google Analytics 4 (Configurable Measurement ID Placeholder)
  // --------------------------------------------------------------------------
  analytics: {
    // Replace with your Google Analytics 4 Measurement ID (e.g., G-ABC123XYZ)
    measurementId: "G-XXXXXXXXXX",
    enabled: true
  }
};

/**
 * ============================================================================
 * RENDERING ENGINE (Binds PORTFOLIO_DATA into semantic DOM elements)
 * ============================================================================
 */

document.addEventListener("DOMContentLoaded", () => {
  renderHero();
  renderAbout();
  renderEducation();
  renderSkills();
  renderProjects();
  renderGitHubActivity();
  fetchGitHubRepos();
  renderInternships();
  renderCertifications();
  renderAchievements();
  renderContactInfo();

  // Initialize interactive components
  initThemeToggle();
  initTypingEffect();
  initNavbarScroll();
  initMobileNav();
  initScrollSpy();
  initBackToTop();
  initContactForm();
  initScrollReveal();
  initAnalytics();
});

/* Helper to safely escape HTML */
function escapeHTML(str) {
  if (!str) return "";
  return str
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#039;");
}

/* 1. Render Hero */
function renderHero() {
  const p = PORTFOLIO_DATA.personal;
  const nameEl = document.getElementById("hero-name");
  const introEl = document.getElementById("hero-intro");
  const resumeBtn = document.getElementById("hero-resume-btn");
  const avatarImg = document.getElementById("hero-avatar");
  const socialsContainer = document.getElementById("hero-socials");

  if (nameEl) nameEl.textContent = p.name;
  if (introEl) introEl.textContent = p.heroIntro;
  if (resumeBtn) resumeBtn.href = p.resumeUrl;
  if (avatarImg) {
    avatarImg.src = p.avatarUrl;
    avatarImg.alt = `${p.name} - Profile Picture`;
  }

  if (socialsContainer) {
    socialsContainer.innerHTML = `
      <a href="${escapeHTML(p.socials.github)}" target="_blank" rel="noopener noreferrer" class="social-link" aria-label="GitHub Profile">
        <i class="fa-brands fa-github"></i>
      </a>
      <a href="${escapeHTML(p.socials.linkedin)}" target="_blank" rel="noopener noreferrer" class="social-link" aria-label="LinkedIn Profile">
        <i class="fa-brands fa-linkedin-in"></i>
      </a>
      ${p.socials.hackerrank ? `
      <a href="${escapeHTML(p.socials.hackerrank)}" target="_blank" rel="noopener noreferrer" class="social-link" aria-label="HackerRank Profile">
        <i class="fa-brands fa-hackerrank"></i>
      </a>` : ""}
      ${p.socials.leetcode ? `
      <a href="${escapeHTML(p.socials.leetcode)}" target="_blank" rel="noopener noreferrer" class="social-link" aria-label="LeetCode Profile">
        <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
          <path d="M16.102 17.93l-2.697 2.607c-.466.467-1.111.662-1.823.662s-1.357-.195-1.824-.662l-4.332-4.363c-.467-.467-.702-1.15-.702-1.863s.235-1.357.702-1.824l4.319-4.38c.467-.467 1.125-.645 1.837-.645s1.357.195 1.823.662l2.697 2.606c.514.515 1.365.497 1.9-.038.535-.536.553-1.387.039-1.901l-2.609-2.636a5.215 5.215 0 0 0-3.85-1.468c-1.503 0-2.906.59-3.957 1.642L3.398 12.45c-1.052 1.052-1.642 2.454-1.642 3.957 0 1.503.59 2.905 1.642 3.957l4.332 4.364c1.051 1.051 2.454 1.641 3.957 1.641 1.503 0 2.906-.59 3.957-1.641l2.609-2.636c.514-.514.496-1.365-.039-1.901-.535-.535-1.386-.553-1.9-.038zM20.811 13.01H10.666c-.742 0-1.344.602-1.344 1.344s.602 1.344 1.344 1.344h10.145c.742 0 1.344-.602 1.344-1.344s-.602-1.344-1.344-1.344z"/>
        </svg>
      </a>` : ""}
      <a href="${escapeHTML(p.socials.email)}" target="_blank" rel="noopener noreferrer" class="social-link" aria-label="Compose email to Pathan Hussain Khan via Gmail" title="Send email via Gmail">
        <i class="fa-solid fa-envelope"></i>
      </a>
    `;
  }
}

/* 2. Render About */
function renderAbout() {
  const about = PORTFOLIO_DATA.about;
  const textContainer = document.getElementById("about-text-container");
  const factsContainer = document.getElementById("about-quick-facts");

  if (textContainer) {
    textContainer.innerHTML = about.paragraphs
      .map(para => `<p class="about-text">${escapeHTML(para)}</p>`)
      .join("");
  }

  if (factsContainer) {
    factsContainer.innerHTML = about.quickFacts
      .map(fact => `
        <div class="highlight-box">
          <div class="highlight-icon">
            <i class="${escapeHTML(fact.icon)}"></i>
          </div>
          <div>
            <div class="highlight-title">${escapeHTML(fact.label)}</div>
            <div class="highlight-value">${escapeHTML(fact.value)}</div>
          </div>
        </div>
      `)
      .join("");
  }
}

/* 3. Render Education Timeline */
function renderEducation() {
  const container = document.getElementById("education-timeline");
  if (!container) return;

  container.innerHTML = PORTFOLIO_DATA.education
    .map(edu => `
      <div class="timeline-item reveal-on-scroll">
        <div class="timeline-dot"></div>
        <div class="timeline-card">
          <div class="timeline-header">
            <h3 class="timeline-degree">${escapeHTML(edu.degree)}</h3>
            <span class="timeline-period"><i class="fa-regular fa-calendar-days"></i> ${escapeHTML(edu.period)}</span>
          </div>
          <p class="timeline-institution">
            <i class="fa-solid fa-building-columns"></i> ${escapeHTML(edu.institution)}
          </p>
          <div class="timeline-badge">
            <i class="fa-solid fa-chart-line"></i> ${escapeHTML(edu.grade)}
          </div>
        </div>
      </div>
    `)
    .join("");
}

/* 4. Render Skills */
function renderSkills() {
  const container = document.getElementById("skills-grid");
  if (!container) return;

  container.innerHTML = PORTFOLIO_DATA.skills
    .map(skillGroup => `
      <div class="skill-category-card reveal-on-scroll">
        <div class="skill-cat-header">
          <div class="skill-cat-icon">
            <i class="${escapeHTML(skillGroup.icon)}"></i>
          </div>
          <h3 class="skill-cat-title">${escapeHTML(skillGroup.category)}</h3>
        </div>
        <div class="skill-tags">
          ${skillGroup.items.map(item => `<span class="skill-pill">${escapeHTML(item)}</span>`).join("")}
        </div>
      </div>
    `)
    .join("");
}

/* 5. Render Projects */
function renderProjects() {
  const container = document.getElementById("projects-grid");
  if (!container) return;

  container.innerHTML = PORTFOLIO_DATA.projects
    .map(proj => `
      <article class="project-card reveal-on-scroll">
        <div class="project-header">
          <h3 class="project-title">${escapeHTML(proj.title)}</h3>
          <div class="project-tags">
            ${proj.tech.map(t => `<span class="project-tag">${escapeHTML(t)}</span>`).join("")}
          </div>
          <ul class="project-bullets">
            ${proj.bullets.map(bullet => `<li class="project-bullet">${escapeHTML(bullet)}</li>`).join("")}
          </ul>
        </div>
        <div class="project-actions">
          <a href="${escapeHTML(proj.githubUrl)}" target="_blank" rel="noopener noreferrer" class="btn btn-secondary">
            <i class="fa-brands fa-github"></i> GitHub
          </a>
          ${proj.liveDemoUrl ? `
          <a href="${escapeHTML(proj.liveDemoUrl)}" target="_blank" rel="noopener noreferrer" class="btn btn-primary">
            <i class="fa-solid fa-arrow-up-right-from-square"></i> Live Demo
          </a>` : ""}
        </div>
      </article>
    `)
    .join("");
}

/* 5b. Render GitHub Contribution Activity */
function renderGitHubActivity() {
  const container = document.getElementById("github-chart-container");
  if (!container) return;

  const username = PORTFOLIO_DATA.github?.username || "PathanHussainKhan";
  // Generates a responsive SVG contribution chart colored in the portfolio's accent color
  const chartUrl = `https://ghchart.rshah.org/38bdf8/${encodeURIComponent(username)}`;

  container.innerHTML = `
    <img 
      src="${escapeHTML(chartUrl)}" 
      alt="${escapeHTML(username)}'s GitHub Contribution Activity" 
      class="github-chart-img" 
      loading="lazy"
      onerror="handleGitHubChartError(this, '${escapeHTML(username)}')"
    />
  `;
}

function handleGitHubChartError(imgElement, username) {
  if (!imgElement || !imgElement.parentElement) return;
  imgElement.parentElement.innerHTML = `
    <div class="github-activity-fallback">
      <p style="margin-bottom: 0.75rem;"><i class="fa-brands fa-github" style="font-size: 1.25rem; color: var(--accent-color);"></i> Continuous active commits and open-source contributions by <strong>@${escapeHTML(username)}</strong>.</p>
      <a href="https://github.com/${escapeHTML(username)}" target="_blank" rel="noopener noreferrer" class="btn btn-secondary btn-sm">
        <i class="fa-solid fa-arrow-up-right-from-square"></i> View Activity Directly on GitHub
      </a>
    </div>
  `;
}

/* GitHub Language Color Map */
const GITHUB_LANG_COLORS = {
  Python: "#3572A5",
  JavaScript: "#f1e05a",
  TypeScript: "#3178c6",
  HTML: "#e34c26",
  CSS: "#563d7c",
  Java: "#b07219",
  C: "#555555",
  "C++": "#f34b7d",
  PHP: "#4F5D95",
  Shell: "#89e051",
  SQL: "#e38c00"
};

/* 5c. Fetch Live GitHub Repositories using GitHub REST API */
async function fetchGitHubRepos() {
  const grid = document.getElementById("github-repos-grid");
  if (!grid) return;

  const g = PORTFOLIO_DATA.github;
  const username = g.username || "PathanHussainKhan";
  const cacheKey = `gh_repos_${username}`;
  const cacheTimeKey = `gh_repos_time_${username}`;
  const cacheDurationMs = (g.cacheDurationMinutes || 15) * 60 * 1000;

  // 1. Show Skeleton Loaders immediately for clean UX
  renderRepoSkeletons(grid, 6);

  // 2. Check sessionStorage cache to preserve GitHub rate limits (60 requests/hr for unauthenticated IP)
  try {
    const cachedTime = sessionStorage.getItem(cacheTimeKey);
    const cachedData = sessionStorage.getItem(cacheKey);

    if (cachedTime && cachedData && (Date.now() - parseInt(cachedTime, 10) < cacheDurationMs)) {
      const repos = JSON.parse(cachedData);
      renderRepoCards(grid, repos);
      return;
    }
  } catch (e) {
    // sessionStorage unavailable or restricted, proceed to fetch
  }

  // 3. Fetch from GitHub REST API
  try {
    const response = await fetch(g.reposEndpoint, {
      headers: {
        Accept: "application/vnd.github.v3+json"
      }
    });

    if (!response.ok) {
      throw new Error(`GitHub API returned status ${response.status}`);
    }

    const repos = await response.json();

    if (!Array.isArray(repos) || repos.length === 0) {
      renderRepoErrorState(grid, username);
      return;
    }

    // Filter out profile README repository if preferred, and slice up to 6
    const filteredRepos = repos.filter(repo => repo.name.toLowerCase() !== username.toLowerCase()).slice(0, 6);
    const finalRepos = filteredRepos.length > 0 ? filteredRepos : repos.slice(0, 6);

    // Save to cache
    try {
      sessionStorage.setItem(cacheKey, JSON.stringify(finalRepos));
      sessionStorage.setItem(cacheTimeKey, Date.now().toString());
    } catch (e) {}

    renderRepoCards(grid, finalRepos);
  } catch (err) {
    console.warn("GitHub API fetch fallback:", err);
    renderRepoErrorState(grid, username);
  }
}

function renderRepoSkeletons(container, count) {
  container.innerHTML = Array.from({ length: count })
    .map(() => `
      <div class="skeleton-card">
        <div class="skeleton-pulse skeleton-title"></div>
        <div class="skeleton-pulse skeleton-line"></div>
        <div class="skeleton-pulse skeleton-line short"></div>
        <div class="skeleton-pulse skeleton-meta"></div>
      </div>
    `)
    .join("");
}

function renderRepoCards(container, repos) {
  container.innerHTML = repos
    .map(repo => {
      const lang = repo.language || "Code";
      const langColor = GITHUB_LANG_COLORS[lang] || "var(--accent-color)";
      const description = repo.description || "Public repository developed by Pathan Hussain Khan.";
      const stars = repo.stargazers_count || 0;
      const forks = repo.forks_count || 0;

      return `
        <a href="${escapeHTML(repo.html_url)}" target="_blank" rel="noopener noreferrer" class="github-repo-card reveal-on-scroll is-revealed" title="View ${escapeHTML(repo.name)} on GitHub">
          <div class="github-repo-top">
            <h4 class="github-repo-name">
              <i class="fa-regular fa-bookmark"></i>
              <span>${escapeHTML(repo.name)}</span>
            </h4>
            <i class="fa-solid fa-arrow-up-right-from-square" style="font-size: 0.8rem; color: var(--text-dim);"></i>
          </div>
          <p class="github-repo-desc">${escapeHTML(description)}</p>
          <div class="github-repo-meta">
            <span class="github-repo-lang">
              <span class="lang-dot" style="background-color: ${langColor};"></span>
              <span>${escapeHTML(lang)}</span>
            </span>
            <div class="github-repo-stats">
              <span class="github-repo-stat" title="Stars"><i class="fa-regular fa-star"></i> ${stars}</span>
              <span class="github-repo-stat" title="Forks"><i class="fa-solid fa-code-fork"></i> ${forks}</span>
            </div>
          </div>
        </a>
      `;
    })
    .join("");
}

function renderRepoErrorState(container, username) {
  container.innerHTML = `
    <div style="grid-column: 1 / -1; background-color: var(--bg-card); border: 1px solid var(--border-subtle); border-radius: var(--border-radius-md); padding: 2rem; text-align: center;">
      <i class="fa-brands fa-github" style="font-size: 2.2rem; color: var(--accent-color); margin-bottom: 0.75rem;"></i>
      <h4 style="font-size: 1.15rem; color: var(--text-main); margin-bottom: 0.5rem;">Explore Projects Directly on GitHub</h4>
      <p style="font-size: 0.9375rem; color: var(--text-muted); max-width: 520px; margin: 0 auto 1.25rem;">
        View all public repositories, open source contributions, and latest code updates directly on GitHub.
      </p>
      <a href="https://github.com/${escapeHTML(username)}?tab=repositories" target="_blank" rel="noopener noreferrer" class="btn btn-primary btn-sm">
        <i class="fa-brands fa-github"></i> View @${escapeHTML(username)} on GitHub
      </a>
    </div>
  `;
}

/* 6. Render Internships */
function renderInternships() {
  const container = document.getElementById("internship-container");
  if (!container) return;

  container.innerHTML = PORTFOLIO_DATA.internships
    .map(intern => `
      <div class="internship-card reveal-on-scroll">
        <div class="internship-badge-row">
          <span class="timeline-period"><i class="fa-regular fa-calendar-days"></i> ${escapeHTML(intern.period)}</span>
          <span class="timeline-badge"><i class="fa-regular fa-clock"></i> ${escapeHTML(intern.duration)}</span>
          ${intern.certificateId ? `<span class="timeline-badge" style="background-color: rgba(var(--accent-rgb), 0.12); color: var(--accent-color); border: 1px solid rgba(var(--accent-rgb), 0.3);"><i class="fa-solid fa-certificate"></i> ID: ${escapeHTML(intern.certificateId)}</span>` : ""}
        </div>
        <h3 class="internship-role">${escapeHTML(intern.role)}</h3>
        <p class="internship-company">
          <i class="fa-solid fa-briefcase"></i> ${escapeHTML(intern.company)}
        </p>
        <ul class="internship-bullets">
          ${intern.bullets.map(b => `<li class="internship-bullet">${escapeHTML(b)}</li>`).join("")}
        </ul>
        ${intern.certificateUrl ? `
        <div style="margin-top: 1.5rem; padding-top: 1.25rem; border-top: 1px solid var(--border-subtle); display: flex; align-items: center; justify-content: space-between; flex-wrap: wrap; gap: 1rem;">
          <a href="${escapeHTML(intern.certificateUrl)}" target="_blank" rel="noopener noreferrer" class="btn btn-secondary" style="font-size: 0.875rem; padding: 0.6rem 1.2rem;">
            <i class="fa-solid fa-file-pdf" style="color: #ef4444;"></i> View Internship Certificate
          </a>
          <span style="font-size: 0.8125rem; color: var(--text-dim);"><i class="fa-solid fa-shield-halved" style="color: #10b981;"></i> Issued: ${escapeHTML(intern.issueDate || intern.period)} | APSCHE &amp; SmartBridge</span>
        </div>` : ""}
      </div>
    `)
    .join("");
}

/* 7. Render Certifications */
function renderCertifications() {
  const container = document.getElementById("certifications-grid");
  if (!container) return;

  container.innerHTML = PORTFOLIO_DATA.certifications
    .map(cert => {
      const isPlaceholder = cert.credentialUrl && cert.credentialUrl.includes("REPLACE_WITH");
      const credLabel = isPlaceholder ? "Credential Link" : "Verify Online";
      return `
      <div class="cert-card reveal-on-scroll">
        <div>
          <div class="cert-icon">
            <i class="${escapeHTML(cert.icon)}"></i>
          </div>
          <h3 class="cert-title">${escapeHTML(cert.title)}</h3>
          <p class="cert-issuer">${escapeHTML(cert.issuer)}</p>
          <p class="cert-date"><i class="fa-regular fa-calendar"></i> ${escapeHTML(cert.date)}</p>
        </div>
        <div class="cert-footer">
          <div class="cert-links-row" style="display: flex; align-items: center; justify-content: space-between; flex-wrap: wrap; gap: 0.6rem;">
            <a href="${escapeHTML(cert.credentialUrl)}" target="_blank" rel="noopener noreferrer" class="cert-link">
              <span>${credLabel}</span>
              <i class="fa-solid fa-arrow-up-right-from-square" style="font-size: 0.75rem;"></i>
            </a>
            ${cert.certificateImage ? `
            <a href="${escapeHTML(cert.certificateImage)}" target="_blank" rel="noopener noreferrer" class="cert-link" title="View certificate document" style="color: var(--accent-color);">
              <i class="fa-regular fa-file-lines" style="font-size: 0.85rem;"></i>
              <span>Certificate</span>
            </a>` : ''}
          </div>
        </div>
      </div>
    `;
    })
    .join("");
}

/* 8. Render Achievements */
function renderAchievements() {
  const container = document.getElementById("achievements-grid");
  if (!container) return;

  container.innerHTML = PORTFOLIO_DATA.achievements
    .map(item => `
      <div class="achievement-card reveal-on-scroll">
        <div class="achievement-badge-icon">
          <i class="${escapeHTML(item.icon)}"></i>
        </div>
        <h3 class="achievement-title">${escapeHTML(item.title)}</h3>
        <p class="achievement-platform">${escapeHTML(item.platform)}</p>
        <p class="about-text" style="font-size: 0.9rem; margin-bottom: 1.25rem;">${escapeHTML(item.description)}</p>
        <a href="${escapeHTML(item.profileUrl)}" target="_blank" rel="noopener noreferrer" class="achievement-link">
          <span>${escapeHTML(item.actionText)}</span>
          <i class="fa-solid fa-arrow-up-right-from-square"></i>
        </a>
      </div>
    `)
    .join("");
}

/* 9. Render Contact Info & Footer */
function renderContactInfo() {
  const c = PORTFOLIO_DATA.contact;
  const emailEl = document.getElementById("contact-email-val");
  const phoneEl = document.getElementById("contact-phone-val");
  const locEl = document.getElementById("contact-location-val");
  const socialEl = document.getElementById("contact-socials");
  const footerCopy = document.getElementById("footer-copy");

  if (emailEl) {
    emailEl.href = `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(c.email)}`;
    emailEl.target = "_blank";
    emailEl.rel = "noopener noreferrer";
    emailEl.textContent = c.email;
    emailEl.title = "Send email via Gmail";
  }
  if (phoneEl && c.phone) {
    phoneEl.href = `tel:${c.phone.replace(/[^0-9+]/g, '')}`;
    phoneEl.textContent = c.phone;
  }
  if (locEl) locEl.textContent = c.location;

  if (socialEl) {
    socialEl.innerHTML = `
      <a href="${escapeHTML(c.socials.github)}" target="_blank" rel="noopener noreferrer" class="social-link" aria-label="GitHub">
        <i class="fa-brands fa-github"></i>
      </a>
      <a href="${escapeHTML(c.socials.linkedin)}" target="_blank" rel="noopener noreferrer" class="social-link" aria-label="LinkedIn">
        <i class="fa-brands fa-linkedin-in"></i>
      </a>
      ${c.socials.hackerrank ? `
      <a href="${escapeHTML(c.socials.hackerrank)}" target="_blank" rel="noopener noreferrer" class="social-link" aria-label="HackerRank">
        <i class="fa-brands fa-hackerrank"></i>
      </a>` : ""}
      ${c.socials.leetcode ? `
      <a href="${escapeHTML(c.socials.leetcode)}" target="_blank" rel="noopener noreferrer" class="social-link" aria-label="LeetCode">
        <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
          <path d="M16.102 17.93l-2.697 2.607c-.466.467-1.111.662-1.823.662s-1.357-.195-1.824-.662l-4.332-4.363c-.467-.467-.702-1.15-.702-1.863s.235-1.357.702-1.824l4.319-4.38c.467-.467 1.125-.645 1.837-.645s1.357.195 1.823.662l2.697 2.606c.514.515 1.365.497 1.9-.038.535-.536.553-1.387.039-1.901l-2.609-2.636a5.215 5.215 0 0 0-3.85-1.468c-1.503 0-2.906.59-3.957 1.642L3.398 12.45c-1.052 1.052-1.642 2.454-1.642 3.957 0 1.503.59 2.905 1.642 3.957l4.332 4.364c1.051 1.051 2.454 1.641 3.957 1.641 1.503 0 2.906-.59 3.957-1.641l2.609-2.636c.514-.514.496-1.365-.039-1.901-.535-.535-1.386-.553-1.9-.038zM20.811 13.01H10.666c-.742 0-1.344.602-1.344 1.344s.602 1.344 1.344 1.344h10.145c.742 0 1.344-.602 1.344-1.344s-.602-1.344-1.344-1.344z"/>
        </svg>
      </a>` : ""}
      <a href="${escapeHTML(c.socials.email)}" target="_blank" rel="noopener noreferrer" class="social-link" aria-label="Compose email to Pathan Hussain Khan via Gmail" title="Send email via Gmail">
        <i class="fa-solid fa-envelope"></i>
      </a>
    `;
  }

  if (footerCopy) footerCopy.textContent = c.copyright;
}

/**
 * ============================================================================
 * INTERACTIVE FEATURES
 * ============================================================================
 */

/* Theme Toggle (Dark / Light Mode with localStorage) */
function initThemeToggle() {
  const themeToggleBtn = document.getElementById("theme-toggle");
  if (!themeToggleBtn) return;

  // Determine starting theme: check localStorage, otherwise default to 'dark'
  const savedTheme = localStorage.getItem("pk_theme") || "dark";
  applyTheme(savedTheme);

  themeToggleBtn.addEventListener("click", () => {
    const currentTheme = document.documentElement.getAttribute("data-theme") || "dark";
    const newTheme = currentTheme === "dark" ? "light" : "dark";
    applyTheme(newTheme);
    localStorage.setItem("pk_theme", newTheme);
  });
}

function applyTheme(theme) {
  document.documentElement.setAttribute("data-theme", theme);
  const themeToggleBtn = document.getElementById("theme-toggle");
  if (!themeToggleBtn) return;

  if (theme === "light") {
    themeToggleBtn.innerHTML = '<i class="fa-solid fa-moon"></i>';
    themeToggleBtn.setAttribute("aria-label", "Switch to dark theme");
    themeToggleBtn.title = "Switch to dark theme";
  } else {
    themeToggleBtn.innerHTML = '<i class="fa-solid fa-sun"></i>';
    themeToggleBtn.setAttribute("aria-label", "Switch to light theme");
    themeToggleBtn.title = "Switch to light theme";
  }
}

/* Typing Effect for Tagline */
function initTypingEffect() {
  const typedEl = document.getElementById("typed-tagline");
  if (!typedEl) return;

  const strings = PORTFOLIO_DATA.personal.typingStrings;
  if (!strings || strings.length === 0) return;

  let stringIndex = 0;
  let charIndex = 0;
  let isDeleting = false;
  const typeSpeed = 80;
  const eraseSpeed = 40;
  const pauseEnd = 1600;

  function type() {
    const currentString = strings[stringIndex];

    if (isDeleting) {
      typedEl.textContent = currentString.substring(0, charIndex - 1);
      charIndex--;
    } else {
      typedEl.textContent = currentString.substring(0, charIndex + 1);
      charIndex++;
    }

    let delay = isDeleting ? eraseSpeed : typeSpeed;

    if (!isDeleting && charIndex === currentString.length) {
      delay = pauseEnd;
      isDeleting = true;
    } else if (isDeleting && charIndex === 0) {
      isDeleting = false;
      stringIndex = (stringIndex + 1) % strings.length;
      delay = 400;
    }

    setTimeout(type, delay);
  }

  type();
}

/* Sticky Navbar Background on Scroll */
function initNavbarScroll() {
  const header = document.querySelector(".site-header");
  if (!header) return;

  window.addEventListener("scroll", () => {
    if (window.scrollY > 40) {
      header.classList.add("scrolled");
    } else {
      header.classList.remove("scrolled");
    }
  }, { passive: true });
}

/* Mobile Hamburger Menu */
function initMobileNav() {
  const hamburger = document.getElementById("hamburger");
  const mobileNav = document.getElementById("mobile-nav");
  if (!hamburger || !mobileNav) return;

  function toggleMenu(open) {
    const isOpen = open !== undefined ? open : !mobileNav.classList.contains("is-open");
    hamburger.classList.toggle("is-active", isOpen);
    mobileNav.classList.toggle("is-open", isOpen);
    hamburger.setAttribute("aria-expanded", String(isOpen));
  }

  hamburger.addEventListener("click", () => toggleMenu());

  // Close menu when clicking on any mobile nav link
  mobileNav.querySelectorAll(".nav-link").forEach(link => {
    link.addEventListener("click", () => toggleMenu(false));
  });

  // Close menu on escape key
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && mobileNav.classList.contains("is-open")) {
      toggleMenu(false);
      hamburger.focus();
    }
  });
}

/* Navbar Scrollspy: Highlights active link based on current section */
function initScrollSpy() {
  const sections = document.querySelectorAll("section[id]");
  const navLinks = document.querySelectorAll(".nav-menu .nav-link, .mobile-nav .nav-link");

  if (!sections.length || !navLinks.length) return;

  function highlightNav() {
    const scrollPos = window.scrollY + 120;

    sections.forEach(sec => {
      const top = sec.offsetTop;
      const height = sec.offsetHeight;
      const id = sec.getAttribute("id");

      if (scrollPos >= top && scrollPos < top + height) {
        navLinks.forEach(link => {
          if (link.getAttribute("href") === `#${id}`) {
            link.classList.add("active");
          } else {
            link.classList.remove("active");
          }
        });
      }
    });
  }

  window.addEventListener("scroll", highlightNav, { passive: true });
  highlightNav();
}

/* Back to Top Floating Button */
function initBackToTop() {
  const btn = document.getElementById("back-to-top");
  if (!btn) return;

  window.addEventListener("scroll", () => {
    if (window.scrollY > 300) {
      btn.classList.add("is-visible");
    } else {
      btn.classList.remove("is-visible");
    }
  }, { passive: true });

  btn.addEventListener("click", () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth"
    });
  });
}

/* Scroll Reveal Animations using IntersectionObserver */
function initScrollReveal() {
  // If user prefers reduced motion, show everything immediately
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    document.querySelectorAll(".reveal-on-scroll").forEach(el => el.classList.add("is-revealed"));
    return;
  }

  const observer = new IntersectionObserver((entries, obs) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-revealed");
        obs.unobserve(entry.target);
      }
    });
  }, {
    rootMargin: "0px 0px -50px 0px",
    threshold: 0.1
  });

  document.querySelectorAll(".reveal-on-scroll").forEach(el => observer.observe(el));
}

/* Resolve Formspree endpoint from PORTFOLIO_DATA or form action */
function resolveFormspreeEndpoint(form) {
  const dataEndpoint = (PORTFOLIO_DATA.contact.formspreeEndpoint || "").trim();
  const attrEndpoint = (form.getAttribute("action") || "").trim();

  if (dataEndpoint && !dataEndpoint.includes("REPLACE_WITH")) {
    return dataEndpoint;
  }
  if (attrEndpoint && !attrEndpoint.includes("REPLACE_WITH")) {
    return attrEndpoint;
  }
  return dataEndpoint || attrEndpoint;
}

/* Client-side Contact Form Validation & Formspree Handler */
function initContactForm() {
  const form = document.getElementById("contact-form");
  const statusBox = document.getElementById("form-status");
  if (!form || !statusBox) return;

  const nameInput = document.getElementById("name");
  const emailInput = document.getElementById("email");
  const messageInput = document.getElementById("message");
  const submitBtn = document.getElementById("form-submit-btn");

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  let isSubmitting = false;

  // Keep form action attribute synced with PORTFOLIO_DATA when configured
  const initialEndpoint = resolveFormspreeEndpoint(form);
  if (initialEndpoint && !initialEndpoint.includes("REPLACE_WITH")) {
    form.setAttribute("action", initialEndpoint);
  }

  // Clear field-specific error styling as the user types
  [nameInput, emailInput, messageInput].forEach(input => {
    if (!input) return;
    input.addEventListener("input", () => {
      input.classList.remove("is-invalid");
      input.setAttribute("aria-invalid", "false");
      const err = document.getElementById(`${input.id}-error`);
      if (err) {
        err.textContent = "";
        err.classList.remove("is-visible");
      }
    });
  });

  form.addEventListener("submit", async (e) => {
    e.preventDefault();

    // Prevent multiple submissions while processing
    if (isSubmitting) return;

    // Reset previous errors and status
    clearFieldErrors();
    clearStatus();

    let isValid = true;
    const nameVal = nameInput ? nameInput.value.trim() : "";
    const emailVal = emailInput ? emailInput.value.trim() : "";
    const messageVal = messageInput ? messageInput.value.trim() : "";

    // Validate Name
    if (!nameVal) {
      showError("name", "Please enter your name.");
      isValid = false;
    } else if (nameVal.length < 2) {
      showError("name", "Name must be at least 2 characters long.");
      isValid = false;
    }

    // Validate Email
    if (!emailVal) {
      showError("email", "Please enter your email address.");
      isValid = false;
    } else if (!emailRegex.test(emailVal)) {
      showError("email", "Please enter a valid email address (e.g. name@example.com).");
      isValid = false;
    }

    // Validate Message
    if (!messageVal) {
      showError("message", "Please enter your message.");
      isValid = false;
    } else if (messageVal.length < 10) {
      showError("message", "Message must be at least 10 characters long.");
      isValid = false;
    }

    if (!isValid) {
      const firstInvalid = form.querySelector(".is-invalid");
      if (firstInvalid) firstInvalid.focus();
      return;
    }

    // Resolve endpoint (prefers configured URL over placeholder)
    const endpoint = resolveFormspreeEndpoint(form);
    const contactEmail = PORTFOLIO_DATA.contact.email || "23jrla43c0@gmail.com";
    const gmailFallbackUrl = `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(contactEmail)}&su=${encodeURIComponent("Portfolio Message from " + nameVal)}&body=${encodeURIComponent(messageVal + "\n\n---\nSent by: " + nameVal + "\nEmail: " + emailVal)}`;

    // Check if endpoint is still unconfigured placeholder
    if (!endpoint || endpoint.includes("REPLACE_WITH_YOUR_FORMSPREE_ID")) {
      statusBox.className = "form-status warning";
      statusBox.innerHTML = `
        <div style="line-height: 1.6;">
          <strong><i class="fa-solid fa-circle-exclamation"></i> Formspree Endpoint Not Configured Yet:</strong><br>
          Add your Formspree form URL (e.g. <code>https://formspree.io/f/your-id</code>) to <code>PORTFOLIO_DATA.contact.formspreeEndpoint</code> in <code>js/main.js</code>.<br>
          <div style="margin-top: 0.85rem;">
            <a href="${gmailFallbackUrl}" target="_blank" rel="noopener noreferrer" class="btn btn-primary" style="font-size: 0.875rem; padding: 0.55rem 1.1rem; display: inline-flex; align-items: center; gap: 0.5rem;">
              <i class="fa-solid fa-envelope"></i> Send Directly via Gmail Instead
            </a>
          </div>
        </div>
      `;
      return;
    }

    // Validate endpoint protocol (HTTPS required for deployed sites)
    if (!/^https:\/\/formspree\.io\/f\/[a-zA-Z0-9_-]+$/.test(endpoint) && !endpoint.startsWith("https://")) {
      statusBox.className = "form-status error";
      statusBox.textContent = "Invalid Formspree endpoint configuration. Please use a valid HTTPS Formspree URL.";
      return;
    }

    // Set loading state on submit button and guard duplicate submits
    isSubmitting = true;
    submitBtn.disabled = true;
    submitBtn.setAttribute("aria-busy", "true");
    const originalBtnContent = submitBtn.innerHTML;
    submitBtn.innerHTML = '<i class="fa-solid fa-spinner fa-spin" aria-hidden="true"></i> Sending Message...';

    // Submit form via Fetch to Formspree
    try {
      const formData = new FormData(form);
      // Include _replyto so Formspree sets Reply-To cleanly even with standard name="email"
      if (emailVal && !formData.has("_replyto")) {
        formData.append("_replyto", emailVal);
      }

      const response = await fetch(endpoint, {
        method: "POST",
        body: formData,
        headers: {
          Accept: "application/json"
        }
      });

      const data = await response.json().catch(() => ({}));

      if (response.ok) {
        statusBox.className = "form-status success";
        trackEvent("contact_form_submitted", { event_category: "Lead" });
        statusBox.innerHTML = `
          <div style="display: flex; align-items: flex-start; gap: 0.6rem; line-height: 1.5;">
            <i class="fa-solid fa-circle-check" style="font-size: 1.25rem; margin-top: 0.15rem; color: #10b981;" aria-hidden="true"></i>
            <div>
              <strong>Thank you, ${escapeHTML(nameVal)}!</strong><br>
              Your message has been sent successfully. I will get back to you soon.
            </div>
          </div>
        `;
        form.reset();
        clearFieldErrors();
      } else {
        const errorMsg = data.error || (Array.isArray(data.errors) && data.errors.map(err => err.message).join(", ")) || "Submission could not be completed. Please try again.";
        statusBox.className = "form-status error";
        statusBox.innerHTML = `
          <div style="line-height: 1.6;">
            <strong><i class="fa-solid fa-triangle-exclamation" aria-hidden="true"></i> Could not send message:</strong> ${escapeHTML(errorMsg)}<br>
            You can also send your message directly to <strong>${escapeHTML(contactEmail)}</strong>:
            <div style="margin-top: 0.85rem;">
              <a href="${gmailFallbackUrl}" target="_blank" rel="noopener noreferrer" class="btn btn-primary" style="font-size: 0.875rem; padding: 0.55rem 1.1rem; display: inline-flex; align-items: center; gap: 0.5rem;">
                <i class="fa-solid fa-envelope"></i> Open in Gmail
              </a>
            </div>
          </div>
        `;
      }
    } catch (err) {
      statusBox.className = "form-status error";
      statusBox.innerHTML = `
        <div style="line-height: 1.6;">
          <strong><i class="fa-solid fa-triangle-exclamation" aria-hidden="true"></i> Network Error:</strong> Unable to reach the form server right now. Please check your connection and try again.<br>
          <div style="margin-top: 0.85rem;">
            <a href="${gmailFallbackUrl}" target="_blank" rel="noopener noreferrer" class="btn btn-primary" style="font-size: 0.875rem; padding: 0.55rem 1.1rem; display: inline-flex; align-items: center; gap: 0.5rem;">
              <i class="fa-solid fa-envelope"></i> Send Directly via Gmail Instead
            </a>
          </div>
        </div>
      `;
    } finally {
      submitBtn.disabled = false;
      submitBtn.setAttribute("aria-busy", "false");
      submitBtn.innerHTML = originalBtnContent;
      isSubmitting = false;
    }
  });

  function showError(fieldId, msg) {
    const input = document.getElementById(fieldId);
    const err = document.getElementById(`${fieldId}-error`);
    if (input) {
      input.classList.add("is-invalid");
      input.setAttribute("aria-invalid", "true");
    }
    if (err) {
      err.textContent = msg;
      err.classList.add("is-visible");
    }
  }

  function clearFieldErrors() {
    ["name", "email", "message"].forEach(fieldId => {
      const input = document.getElementById(fieldId);
      const err = document.getElementById(`${fieldId}-error`);
      if (input) {
        input.classList.remove("is-invalid");
        input.setAttribute("aria-invalid", "false");
      }
      if (err) {
        err.textContent = "";
        err.classList.remove("is-visible");
      }
    });
  }

  function clearStatus() {
    statusBox.className = "form-status";
    statusBox.textContent = "";
  }
}

/**
 * ============================================================================
 * GOOGLE ANALYTICS 4 (GA4) INTEGRATION & EVENT TRACKING
 * ============================================================================
 */

function initAnalytics() {
  const gaId = PORTFOLIO_DATA.analytics?.measurementId;
  const isEnabled = PORTFOLIO_DATA.analytics?.enabled !== false;

  // Guard: Only initialize when configured with a real Measurement ID
  if (!isEnabled || !gaId || gaId === "G-XXXXXXXXXX" || gaId.includes("REPLACE_WITH")) {
    return;
  }

  try {
    const script = document.createElement("script");
    script.async = true;
    script.src = `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(gaId)}`;
    document.head.appendChild(script);

    window.dataLayer = window.dataLayer || [];
    function gtag() { window.dataLayer.push(arguments); }
    window.gtag = gtag;

    gtag("js", new Date());
    gtag("config", gaId, {
      send_page_view: true,
      anonymize_ip: true
    });

    setupAnalyticsEventListeners();
  } catch (err) {
    console.warn("Analytics initialization skipped:", err);
  }
}

function trackEvent(eventName, eventParams = {}) {
  if (typeof window.gtag === "function") {
    window.gtag("event", eventName, eventParams);
  }
}

function setupAnalyticsEventListeners() {
  // Track Resume Download
  const resumeBtn = document.getElementById("hero-resume-btn");
  if (resumeBtn) {
    resumeBtn.addEventListener("click", () => {
      trackEvent("resume_download", {
        event_category: "Engagement",
        event_label: "Pathan_Hussain_Khan_Resume.pdf"
      });
    });
  }

  // Track Theme Toggle
  const themeToggle = document.getElementById("theme-toggle");
  if (themeToggle) {
    themeToggle.addEventListener("click", () => {
      const activeTheme = document.documentElement.getAttribute("data-theme") || "dark";
      trackEvent("theme_toggle", {
        theme_selected: activeTheme
      });
    });
  }

  // Track View All GitHub Repositories Click
  const viewAllBtn = document.getElementById("view-all-projects-btn");
  if (viewAllBtn) {
    viewAllBtn.addEventListener("click", () => {
      trackEvent("view_all_github_projects", {
        event_category: "Navigation"
      });
    });
  }
}


