# Pathan Hussain Khan — Personal Portfolio Website

A modern, responsive, and accessible personal portfolio website built with **vanilla HTML, CSS, and JavaScript**. Designed for a clean, professional dark/light developer aesthetic with zero frameworks, no build steps, and instant GitHub Pages deployment.

---

## 🚀 Features

- **Zero Build Step:** 100% vanilla HTML5, CSS3, and modern JavaScript. Edit any file and reload!
- **Data-Driven Architecture:** All personal details, projects, skills, education, certifications, and achievements are organized in a single `PORTFOLIO_DATA` object at the top of `js/main.js`. Update your details without touching the HTML!
- **Theme Switcher:** Dark theme by default with smooth Light/Dark toggle, automatically remembered across sessions using `localStorage`.
- **Dynamic Typing Animation:** Animated tagline on the Hero section with accessible `aria-label`.
- **Responsive & Mobile-First:** Fluid layout with sticky backdrop-blur navigation bar, active section scrollspy, and mobile hamburger drawer.
- **Scroll-Reveal Animations:** Subtle IntersectionObserver-powered fade and slide animations (respects `prefers-reduced-motion`).
- **Working Formspree Contact Form:** Client-side validation for name, email, and message length with informative alert banners.
- **SEO & Social Ready:** Complete Open Graph (`og:*`), Twitter Cards, meta tags, and SVG favicon.

---

## 📁 Project Structure

```text
├── index.html            # Main semantic HTML structure & meta tags
├── css/
│   └── style.css         # Modern responsive styles, CSS variables & themes
├── js/
│   └── main.js           # PORTFOLIO_DATA object, DOM renderer, and interactions
├── assets/
│   ├── avatar.svg        # Developer vector avatar / profile illustration
│   ├── favicon.svg       # Branded browser favicon
│   └── resume.pdf        # Downloadable resume placeholder (replace with your PDF)
└── README.md             # Documentation, deployment guide & placeholder checklist
```

---

## 💻 How to Run Locally

Because this project uses vanilla web standards, you can preview it immediately:

### Option 1: Direct Browser Open
Simply double-click `index.html` or right-click `index.html` and select **Open with Chrome / Edge / Firefox**.

### Option 2: Using VS Code Live Server (Recommended)
1. Open this project folder in Visual Studio Code.
2. Install the **Live Server** extension (by Ritwick Dey).
3. Right-click `index.html` and click **"Open with Live Server"**.
4. The site will open at `http://127.0.0.1:5500`.

### Option 3: Using Python HTTP Server (if installed)
In your terminal, navigate to this directory and run:
```bash
python -m http.server 8000
```
Then visit `http://localhost:8000` in your web browser.

---

## 🌐 How to Deploy to GitHub Pages

Deploying your portfolio to GitHub Pages is completely free and takes less than 2 minutes:

### Step 1: Initialize Git and Commit
In your terminal, run:
```bash
git init
git add .
git commit -m "Initial commit: Pathan Hussain Khan portfolio website"
```

### Step 2: Create a GitHub Repository
1. Go to [github.com/new](https://github.com/new).
2. For a custom username page, name your repository:
   `PathanHussainKhan.github.io`
   *(Alternatively, you can name it `portfolio` or anything you like).*
3. Leave it **Public** and do not add a README (you already have this one).
4. Click **Create repository**.

### Step 3: Push Your Code
Link your local repository to GitHub and push your `main` branch:
```bash
git remote add origin https://github.com/PathanHussainKhan/PathanHussainKhan.github.io.git
git branch -M main
git push -u origin main
```
*(If you named your repository something else like `portfolio`, replace the URL with your repository's URL).*

### Step 4: Enable GitHub Pages
1. On GitHub, go to your repository's **Settings** tab.
2. Click **Pages** in the left sidebar (under "Code and automation").
3. Under **Build and deployment**:
   - **Source:** Select `Deploy from a branch`.
   - **Branch:** Select `main` and folder `/(root)`.
4. Click **Save**.
5. Wait 1–2 minutes. Your live website will be live at:
   - `https://pathanhussainkhan.github.io/` (if using user repo), or
   - `https://pathanhussainkhan.github.io/portfolio/` (if using sub-repo).

---

## ✏️ Placeholders Checklist (What You Need to Replace)

All your content is conveniently centralized at the top of [`js/main.js`](js/main.js) in the `PORTFOLIO_DATA` object.

Here is the quick list of placeholders to customize with your own links and credentials:

| # | Item | Location | Current Placeholder Value | Description |
|---|------|----------|---------------------------|-------------|
| 1 | **Resume PDF** | `assets/resume.pdf` | Generated from your resume document | ✅ Configured with your actual 2-page resume! |
| 2 | **PrepAI GitHub Repo** | `js/main.js` (`projects[0].githubUrl`) | `https://github.com/PathanHussainKhan/ai-based-interview-preparation` | ✅ Configured with your GitHub repo! |
| 3 | **PrepAI Live Demo** | `js/main.js` (`projects[0].liveDemoUrl`) | `https://ai-based-interview-preparation-1-s5xc.onrender.com/` | ✅ Configured with your live Render deployment! |
| 4 | **Student Management System Repo** | `js/main.js` (`projects[1].githubUrl`) | `https://github.com/PathanHussainKhan/student-management-system` | ✅ Configured with your GitHub repo! |
| 5 | **NPTEL Java Certificate** | `js/main.js` (`certifications[0].credentialUrl`) | `https://nptel.ac.in/noc/Ecertificate/?q=NPTEL24CS105S566600058` | ✅ Configured with your verified NPTEL certificate & document! |
| 6 | **IBM AI Certificate** | `js/main.js` (`certifications[1].credentialUrl`) | `https://www.credly.com/badges/1a742f1c-8887-42b3-9ac5-b258b9222f21` | ✅ Configured with your verified Credly badge! |
| 7 | **Cisco Python Certificate** | `js/main.js` (`certifications[2].credentialUrl`) | `https://www.credly.com/badges/98c56f49-c772-4747-9435-c53244701c45` | ✅ Configured with verified Credly badge & official completion PDF (`assets/cisco-python-certificate.pdf`)! |
| 8 | **Internship Certificate** | `assets/internship-certificate.pdf` | APSCHE & SmartBridge AI/ML Internship Certificate | ✅ Configured with Certificate ID: VIP-AIML-2026-8355! |
| 9 | **HackerRank Profile** | `js/main.js` (`achievements[0].profileUrl`) | `https://www.hackerrank.com/profile/23jr1a43c0` | ✅ Configured with your HackerRank profile! |
| 10 | **LeetCode Profile** | `js/main.js` (`achievements[1].profileUrl` & `achievements[2].profileUrl`) | `https://leetcode.com/u/Pathan_Hussain_Khan_23/` | ✅ Configured with your LeetCode profile! |
| 11 | **Formspree Endpoint** | `index.html` (`<form action="...">`) & `js/main.js` (`contact.formspreeEndpoint`) | `https://formspree.io/f/mdegnaze` | ✅ Configured with your live Formspree endpoint! |
| 12 | **Profile Picture (Optional)** | `assets/avatar.svg` | Modern developer vector avatar | If you prefer a real photo of yourself, place an image (e.g., `assets/photo.jpg`) and update `avatarUrl: "assets/photo.jpg"` in `js/main.js`. |

---

## 🛡️ License & Attribution

Designed and developed for **Pathan Hussain Khan**. Free to use, adapt, and build upon.

