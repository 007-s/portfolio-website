# Sayeed Bin Ataur Rahman Aditta – Academic Portfolio

This repository contains the source files for a lightweight, static portfolio website for **Sayeed Bin Ataur Rahman Aditta**.

The site presents Sayeed’s biography, education, publications, conference talks, skills, volunteering experience and contact information. It is designed to be responsive, accessible and simple to maintain.

## 📁 Structure

```
├── index.html          # Home page with hero section and current focus
├── about.html          # Narrative biography and research interests
├── education.html      # Academic background and grades
├── publications.html   # List of publications with abstracts and DOI links
├── talks.html          # Accepted conference presentations
├── skills.html         # Research, technical and tooling skills
├── volunteering.html   # Community service and tutoring
├── contact.html        # Contact details and a mailto form
├── cv.html             # Embedded PDF CV with download link
├── assets/
│   └── cv.pdf          # Original CV document
├── styles.css          # Shared styles and dark‑mode variables
├── script.js           # Theme toggle and persistence
├── robots.txt          # Crawler directives
├── sitemap.xml         # Basic sitemap
└── README.md           # This file
```

## 🛠️ Running locally

You don’t need any special tooling—everything is plain HTML/CSS/JS. To preview the site, open `index.html` in your web browser or run a simple HTTP server:

```bash
python3 -m http.server --directory . 8080
# Then visit http://localhost:8080/index.html
```

## ✏️ Updating content

All content lives in the HTML files. To update a section:

1. Open the corresponding `.html` file in a text editor (for example, `publications.html`).
2. Locate the card or paragraph you want to edit and adjust the text. Keep titles, dates, DOIs and names accurate to the CV.
3. Save the file and refresh your browser to see the change.

For major additions (e.g. adding a new publication), copy the structure of an existing `<div class="card">` block and adjust the fields accordingly.

## 🚀 Deploying

You can host this site anywhere that serves static files (GitHub Pages, Netlify, Vercel, etc.). Here’s a quick path using **Netlify**:

1. Create a free Netlify account (if you haven’t already).
2. Drag the entire `portfolio_site` folder into [Netlify Drop](https://app.netlify.com/drop) or link a new site from a Git repository.
3. Netlify will give you a public URL. To keep the site online indefinitely, sign in and associate the drop with your account.

Alternatively, push this folder to a Git repository and enable GitHub Pages in the repository settings to deploy via GitHub Pages.

---

**Author:** Sayeed Bin Ataur Rahman Aditta  
**Website:** [Personal site](https://sites.google.com/view/sayeedbinataurrahmanaditta)