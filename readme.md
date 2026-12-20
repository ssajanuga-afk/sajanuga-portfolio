# Sajanuga Sivakaran – 3D Developer Portfolio

A modern, animated, responsive 3D developer portfolio built with **HTML5, CSS3, and Vanilla JavaScript**, featuring a dark black and electric blue visual theme, interactive 3D cube and tilted cards, constellation particle canvas, typing effect, scroll-triggered animations, project detail modals, academic project filters, and a dark/light theme toggle.

## Profile

- **Name:** Sajanuga Sivakaran
- **Location:** Jaffna, Sri Lanka
- **Education:** Higher Diploma in Information Technology (HDIT), 2nd Year – SLIIT City Uni
- **Academic Performance:** Year 1 Semester 1 GPA `2.61` → Year 1 Semester 2 GPA `3.17`
- **Career Goal:** Web Developer Intern / PHP Full Stack Developer / Software Engineering
- **GitHub:** https://github.com/ssajanuga-afk
- **Email:** ssajuga@gmail.com

## Sections

1. **Home** – Hero with animated role typing effect, particle constellation canvas, 3D rotating tech cube, orbital rings, and interactive code window
2. **About Me** – Profile summary and truthful quick-fact cards
3. **Education & Academic Performance** – HDIT timeline, animated GPA progress bars, and SVG GPA trend chart (`2.61 → 3.17`)
4. **Technical Skills** – Frontend & UI, Backend & Mobile, Databases & Foundations
5. **Featured Projects**
   - **BuyVerse.lk** – E-Commerce Website (PHP, MySQL, HTML, CSS, JavaScript) with GitHub link
   - **Event Management System** – (PHP, MySQL, HTML, CSS, JavaScript) with GitHub link
   - **Smart Shop Manager** – Android Application • Android Studio (Java, Android Studio, SQLite, REST APIs; highlights Key Contributions: Staff Sign-in, PIN Security, Role-Based Access Control, Staff Account Management, Logout and Account Switching)
6. **Academic Projects** (with category filters)
   - **Fuel QR Registration System** – https://github.com/ssajanuga-afk/Fuel-QR-Registration-System
   - **Secure Multi-Site Network Design** – https://github.com/ssajanuga-afk/Cisco-Multi-Site-Network-Design
   - Java Data Structures & Algorithms (Hash Table, BST, Heap)
   - UBuy – E-Commerce Website UI/UX Prototype (Figma Make)
   - **LearnHub – Learning Platform** – https://github.com/ssajanuga-afk/LearnHub-Learning-Platform (frontend-focused academic project)
7. **CV Download** – Dedicated CV section and modal (no fake CV included)
8. **Contact** – Real email with one-click copy, GitHub link, location, and validated contact form opening the user's email client

## Project Structure

```text
.
├── index.html                  # Semantic single-page portfolio structure
├── styles.css                  # Dark black + electric blue 3D styling & responsiveness
├── script.js                   # Particles, typing, 3D tilt, modals, filters & interactions
├── readme.md                   # Documentation
└── assets/
    └── placeholders/           # Clean SVG wireframe placeholder visuals (replace with real screenshots)
```

## Adding Your Real CV PDF

No fake CV file is included in this repository. When your official CV is ready:

1. Save it as `assets/Sajanuga-Sivakaran-CV.pdf`
2. Open `script.js` and change:
   ```js
   const CV_AVAILABLE = false;
   ```
   to:
   ```js
   const CV_AVAILABLE = true;
   ```
All **Download CV** buttons will automatically start downloading your real PDF.

## Replacing Placeholder Screenshots

All project preview images in `assets/placeholders/` are clean wireframe placeholders labeled as placeholders. Replace any SVG file (or update its `src` in `index.html` and `PROJECT_DATA` inside `script.js`) once you capture real screenshots of your projects.

## Running Locally

Open `index.html` directly in a browser, or run a lightweight local server:

```bash
python -m http.server 5500
```

Then visit `http://localhost:5500`.
