# LLM Prompt — Dr. Oussama Serhane Research + Innovation Portfolio

# PROMPT

You are a senior React/TypeScript architect, UI/UX designer, motion designer, and creative developer. Build a modern, responsive, accessible, production-ready **research + innovation portfolio** for **Dr. Oussama Serhane**.

The site must be:

- **Component-based** using React
- **Data-driven**: almost all content editable by changing JSON files
- Built with **modern and stable libraries**
- Rich in **modern animation**, especially an innovative **“serving and guiding”** experience
- Deployable as a static site on **Cloudflare Pages** (e.g. `https://oussama.pages.dev`)

---

## 1. Tech Stack

Use these technologies unless a strong reason exists to replace one:

- **React 18+** with **Vite** and **TypeScript**
- **React Router DOM** for routing
- **Tailwind CSS** + **shadcn/ui** (Radix UI) for UI components
- **Framer Motion / Motion** for animations and page transitions
- **Lucide React** for icons
- **Fuse.js** for searchable/filterable publications
- **Lottie React** or **Rive** for the “serving and guiding” character animation
- Optional, lazy-loaded: **React Three Fiber + Drei** for a 3D drone/robot guide
- **react-intersection-observer**, **clsx**, **tailwind-merge**
- **react-markdown** + **remark-gfm** for blog/article rendering
- **remark-math** + **rehype-katex** for equations in scientific blog posts
- Deploy target: **Cloudflare Pages**

Do **not** use Next.js unless explicitly requested. Use React + Vite.

---

## 2. Architecture & File Structure

Create a clean, scalable structure similar to:

```text
src/
  components/
    layout/
      Navbar.tsx
      Footer.tsx
      SectionWrapper.tsx
      ScrollProgress.tsx
    guide/
      AnimatedGuide.tsx
      GuideTooltip.tsx
      GuidePath.tsx
    home/
      Hero.tsx
      SocialLinks.tsx
      ResearchBadges.tsx
    about/
      AboutSection.tsx
      Timeline.tsx
    research/
      ResearchThemes.tsx
      ResearchCard.tsx
      ResearchDetail.tsx
    publications/
      PublicationsList.tsx
      PublicationCard.tsx
      PublicationFilters.tsx
    projects/
      ProjectsGrid.tsx
      ProjectCard.tsx
      ProjectModal.tsx
    fablab/
      FablabSection.tsx
    entrepreneurship/
      CDESection.tsx
    teaching/
      TeachingSection.tsx
    activities/
      ActivitiesSection.tsx
    blog/
      BlogList.tsx
      BlogCard.tsx
      BlogPostContent.tsx
    cv/
      CVSection.tsx
    contact/
      ContactSection.tsx
    ui/
      Button.tsx
      Card.tsx
      Badge.tsx
      Tabs.tsx
      Dialog.tsx
      Input.tsx
  data/
    site.json
    links.json
    about.json
    research.json
    publications.json
    projects.json
    fablab.json
    entrepreneurship.json
    teaching.json
    activities.json
    cv.json
    contact.json
    blog.json
  content/
    blog/
      scientific-note-template.md
  types/
    index.ts
  pages/
    HomePage.tsx
    AboutPage.tsx
    ResearchPage.tsx
    PublicationsPage.tsx
    ProjectsPage.tsx
    FablabPage.tsx
    EntrepreneurshipPage.tsx
    TeachingPage.tsx
    ActivitiesPage.tsx
    CVPage.tsx
    BlogPage.tsx
    BlogPostPage.tsx
    ContactPage.tsx
  App.tsx
  main.tsx
  index.css
public/
  cv/
    Oussama_Serhane_CV.pdf
  images/
    projects/
    fablab/
    blog/
  animations/
    guide.json
```

**Important:** Components must read from `/src/data/*.json`. Do not hardcode text, links, publications, projects, or research themes inside components. The user must be able to edit JSON files to update the site.

---

## 3. Data-Driven JSON Requirement

Each section must have a corresponding JSON file. Provide TypeScript interfaces for each.

Example JSON structures:

### `site.json`

```json
{
  "name": "Dr. Oussama Serhane",
  "tagline": "Computer Science Academic • Researcher • Innovation & Entrepreneurship",
  "keywords": ["AI", "Edge Computing", "Robotics", "5G/6G", "UAVs", "Digital Twins"],
  "location": "Sidi Bel-Abbes, Algeria",
  "email": "o.serhane@esi-sba.dz",
  "phone": "+213 657 62 46 68"
}
```

### `links.json`

```json
{
  "linkedin": "https://linkedin.com/in/soussama",
  "github": "https://github.com/oussamaserhane",
  "googleScholar": "TO_BE_ADDED",
  "orcid": "TO_BE_ADDED",
  "esiSba": "https://www.esi-sba.dz",
  "fablab": "https://fablab.esi-sba.dz",
  "webpage": "TO_BE_ADDED"
}
```

### `publications.json`

```json
[
  {
    "title": "GCN-ATO: GCN-Assisted Task Offloading for Multi-Access Edge Computing in Hetnets",
    "authors": ["Oussama Serhane", "H. Moungla"],
    "venue": "IEEE International Conference on Communications (ICC)",
    "year": 2025,
    "doi": "TO_BE_ADDED",
    "pdf": "TO_BE_ADDED",
    "googleScholar": "TO_BE_ADDED",
    "tags": ["MEC", "Edge Computing", "GCN", "HetNets"]
  }
]
```

### `research.json`

```json
[
  {
    "theme": "AI & Edge Intelligence",
    "items": [
      {
        "title": "AI-assisted edge intelligence",
        "problem": "TO_BE_ADDED",
        "approach": "TO_BE_ADDED",
        "results": "TO_BE_ADDED",
        "publication": "TO_BE_ADDED",
        "codeDemo": "TO_BE_ADDED"
      }
    ]
  }
]
```

### `projects.json`

```json
[
  {
    "title": "ESI-SBA Virtual Tour",
    "category": "IoT/Edge/Web",
    "description": "Principal developer of the ESI-SBA virtual tour website.",
    "image": "/images/projects/esi-sba-virtual-tour.jpg",
    "video": "",
    "link": "TO_BE_ADDED",
    "tags": ["React", "Full-Stack", "Virtual Tour"],
    "featured": true
  }
]
```

Use `TO_BE_ADDED` for missing links, DOIs, PDFs, Google Scholar, ORCID, etc. Do not invent fake data.

---

## 4. Site Pages & Sections

### Home

- **Hero**
  - Dr. Oussama Serhane
  - Computer Science Academic • Researcher • Innovation & Entrepreneurship
  - AI · Edge Computing · Robotics · 5G/6G · UAVs · Digital Twins
- Clean visual introduction with links to:
  - LinkedIn
  - Google Scholar
  - ORCID
  - GitHub
  - ESI-SBA
  - Fablab
- Use known links:
  - LinkedIn: `https://linkedin.com/in/soussama`
  - GitHub: `https://github.com/oussamaserhane`
  - ESI-SBA: `https://www.esi-sba.dz`
  - Fablab: `https://fablab.esi-sba.dz`
  - Google Scholar / ORCID: use `TO_BE_ADDED` placeholders.
- Add email `o.serhane@esi-sba.dz` and phone `+213 657 62 46 68`.

### About

Professional summary:

> Lecturer Class B at the Higher School of Engineering of Sidi Bel Abbes (ESI-SBA), Algeria. Researcher in the “Service Oriented Computing” research group at LabRI-SBA. Ph.D. in Computer Science from Mustapha Stambouli University, Mascara (2022). Research interests include Robotics, Artificial Intelligence, Large Language Models, Drones and UAV Systems, Digital Twins, 5G and Next-Generation Wireless Networks, Internet of Things, Information-Centric Networking, Named Data Networking, Complex Networks, Mobile Edge Computing, Metaheuristic Optimization, and Deep Reinforcement Learning. Taught Object-Oriented Programming, Artificial Intelligence, and Algorithms and Data Structures, with a focus on Java. Supervised the ESI-SBA team that won 1st place in the Junior Category at DroneLoad International 2025 in Paris, France. Published in IEEE Internet of Things, Computer Communications, ICC, IWCMC, and other venues. Full-stack developer and Head of CDE.

### Research

Organize by themes:

1. AI & Edge Intelligence
2. Cloud–Edge Computing
3. MEC / 5G / 6G
4. UAV & Drone Systems
5. Digital Twins
6. IoT
7. Optimization

Each research item should follow:

**Problem → Approach → Results → Publication → Code/Demo**

### Publications

Searchable/filterable list. Each publication must include:

- Title
- Authors
- Venue
- Year
- DOI
- PDF
- Google Scholar link

Initial publications from the provided CV:

1. **GCN-ATO: GCN-Assisted Task Offloading for Multi-Access Edge Computing in Hetnets**  
   Oussama Serhane, H. Moungla  
   IEEE International Conference on Communications (ICC), 2025

2. **PbCP: A Profit-based Cache Placement Scheme for Next-Generation IoT-based ICN Networks**  
   Oussama Serhane, K. Yahiaoui, B. Nour, Rasheed Hussain, Syed Muhammad Ahsan Kazmi, H. Moungla  
   Computer Communications, 2022

3. **Energy-aware Cache Placement Scheme for IoT-based ICN Networks**  
   Oussama Serhane, K. Yahiaoui, B. Nour, H. Moungla  
   IEEE International Conference on Communications (ICC), 2021

4. **A Survey of ICN Content Naming and In-network Caching in 5G and Beyond 2020 Networks**  
   Oussama Serhane, K. Yahiaoui, B. Nour, H. Moungla  
   IEEE Internet of Things Journal

5. **CnS: A Cache and Split Scheme for 5G-enabled ICN Networks**  
   Oussama Serhane, K. Yahiaoui, B. Nour, H. Moungla  
   IEEE International Conference on Communications (ICC), 2020

6. **A Label-based Producer Mobility Support in 5G-enabled ICN Networks**  
   Oussama Serhane, K. Yahiaoui, B. Nour, H. Moungla  
   International Wireless Communications and Mobile Computing (IWCMC), 2020

Use `TO_BE_ADDED` for missing DOI/PDF/Google Scholar links.

### Projects ⭐

This is one of the strongest sections. Use large project cards with photos/videos, tags, and links.

Feature examples:

- UAV swarm / MEC projects
- Digital Twin + ICN/NDN
- Robotics projects
- SAHM delivery robot
- QUADBOT
- IoT/Edge projects
- ESI-SBA Virtual Tour
- Fablab projects
- DroneLoad International 2025 – 1st place, Junior Category, Paris

Each project card should support:

- Title
- Category
- Description
- Image / video
- Tags
- Link
- Featured flag

### Fablab

Dedicated section showing what the team is building.

Link: [ESI-SBA Fablab](https://fablab.esi-sba.dz)

### Entrepreneurship / CDE

Section for the user’s role as **Head of CDE**:

- Activities
- Programs
- Startups / projects
- Entrepreneurship ecosystem
- Events, training, and mentorship

### Teaching

- Courses: Object-Oriented Programming (OOP), Artificial Intelligence (AI), Algorithms and Data Structures, Java programming
- Teaching material
- Student projects
- Supervised teams and achievements

### Blog / Research Notes

Add a dedicated blog area for occasional scientific and technical publishing. It should support:

- Scientific explainers, experiment notes, technical tutorials, research commentary, and longer-form ideas
- Search and filtering by title, category, and tags
- JSON metadata in `src/data/blog.json`
- Markdown article bodies in `src/content/blog/*.md`
- GitHub-flavored Markdown tables
- Fenced code blocks
- Mathematical notation using KaTeX (`$...$`, `$$...$$`)
- Images/figures from `public/images/blog/`
- Draft vs. published status; drafts must not be visible in production
- Reading-time metadata, publication/update dates, category, tags, cover image, and featured flag
- A reusable `scientific-note-template.md` with: Abstract → Motivation/Research Question → Background → Method/Experiment → Results → Interpretation & Limitations → Reproducibility → References
- The Home page should include a small “Blog / Research Notes” preview area.

Do not invent scientific claims or results. Use `TO_BE_ADDED` in the template where source material is missing.

### Academic & Professional Activities

- Conferences
- Workshops
- International training
- Collaborations
- Committees
- Include: Soft Skills Training ICT-A Course, Fujitsu, Japan, 08/2024 – 12/2024

### CV

- Downloadable PDF
- Place file at `/public/cv/Oussama_Serhane_CV.pdf`
- Link from CV page and navbar/footer

### Contact

- Professional email: `o.serhane@esi-sba.dz`
- LinkedIn
- ORCID
- GitHub
- Google Scholar
- ESI-SBA
- Fablab

---

## 5. Signature Animation — “Serving and Guiding”

Create an innovative animation system where a **guide character** serves and guides the visitor through the portfolio.

Concept: **“Dr. S Guide”** — a small friendly drone/robot/assistant.

Behavior:

- Floats at the bottom-right or follows a subtle path.
- On scroll, it moves toward the active section, points to it, and shows a tooltip.
- When the user explores research themes, it “serves” a card with **Problem → Approach → Results**.
- In Publications, it helps search/filter by flying to the filter bar and highlighting results.
- In Projects, it presents project cards like a tray.
- In Contact, it points to email/LinkedIn/ORCID.
- Use **Lottie** or **Rive** for 2D animation.
- Optional: use **React Three Fiber** for a lightweight 3D drone guide, lazy-loaded.
- Must respect `prefers-reduced-motion`. Provide a static fallback.

Other modern animations:

- Hero: animated ICN/NDN packets, 5G waves, UAV flight path, digital twin graph.
- Scroll-driven reveals, parallax, progress bar.
- Active nav highlighting with smooth scrolling.
- 3D tilt cards, magnetic buttons, cursor spotlight.
- Page transitions with Framer Motion.
- Loading animation using Lottie/SVG.

Accessibility:

- Keyboard navigation
- ARIA labels
- Focus states
- Reduced motion support
- Semantic HTML
- WCAG AA contrast

---

## 6. Responsive, SEO & Performance

- Mobile-first responsive design.
- SEO meta tags, Open Graph, Twitter cards.
- Sitemap and `robots.txt`.
- Lazy-loaded images and code splitting.
- Optimized fonts and assets.
- Cloudflare Pages deployment instructions.

---

## 7. Source Data to Use for Initial JSON

Use this as the source of truth. Do not invent fake data.

### Identity

- Name: Oussama Serhane, Ph.D.
- Location: Sidi Bel-Abbes, Algeria
- Email: o.serhane@esi-sba.dz
- Phone: +213 657 62 46 68
- LinkedIn: linkedin.com/in/soussama
- GitHub: github.com/oussamaserhane
- Webpage: TO_BE_ADDED
- ESI-SBA: https://www.esi-sba.dz
- Fablab: https://fablab.esi-sba.dz
- Google Scholar: TO_BE_ADDED
- ORCID: TO_BE_ADDED

### Current Position

Lecturer Class B, Higher School of Engineering of Sidi Bel Abbes (ESI-SBA), Algeria. Present.

- Researcher in the “Service Oriented Computing” research group at LabRI-SBA.
- Research interests: Robotics, Artificial Intelligence (AI), Large Language Models (LLMs), Drones and UAV Systems, Digital Twins, 5G and Next-Generation Wireless Networks, Internet of Things (IoT), Information-Centric Networking (ICN), Named Data Networking (NDN), Complex Networks, Mobile Edge Computing (MEC), Metaheuristic Optimization, and Deep Reinforcement Learning.
- Taught Object-Oriented Programming (OOP), Artificial Intelligence (AI), and Algorithms and Data Structures, with a focus on Java programming.
- Supervised the ESI-SBA team that won 1st place in the Junior Category at DroneLoad International 2025 – A Global Challenge, held in Paris, France.
- Published in renowned journals (IEEE Internet of Things, Computer Communications) and top international conferences such as ICC and IWCMC.

### Education

- **Ph.D. in Computer Science** — Mustapha Stambouli University, Mascara, Algeria, Sep 2018 – Jun 2022  
  Dissertation: Proactive Mobility, Naming and Caching in Future Beyond 5G Network-Based Mobile Service  
  Keywords: Content-Centric Networking, Information-centric Networks, Named Data Networking, Mobility, Caching, 5G, Complex Network, Predictive and Proactive Model  
  Advisors: Hassine Moungla, Khadidja Yahiaoui

- **M.Sc. in Computer Science** — Djillali Liabes University, Sidi Bel Abbes, Algeria, Sep 2014 – Jun 2016 (Distinction)  
  Field: Information Systems and Telecommunication: Distributed Information System  
  Master's Thesis: Design and Conception of a Management System Application for Teaching Tasks as an Accessory for ESI of SBA  
  Advisor: Pr. Bensaber Djamel

- **B.Sc. in Computer Science** — Djillali Liabes University, Sidi Bel Abbes, Algeria, Sep 2011 – Jun 2014  
  Field: Computer Networking  
  Bachelor's Thesis: Design and Conception of a Distributed System: Application of Purchasing  
  Advisor: Pr. Keskes Nabil

### Professional Experience

- **Full-Stack Developer**  
  - Expertise in back-end and front-end development.  
  - Proficient in Java, Python, C, JavaScript, PHP, Node.js, React.  
  - Principal developer of the ESI-SBA virtual tour website.  
  - Strong knowledge of Artificial Intelligence, deep learning, deep reinforcement learning, queuing theory, and optimization.

- **Training and Certifications**  
  - 08/2024 – 12/2024: Soft Skills Training ICT-A Course, Fujitsu, Japan.  
    Four-month program focused on professional and technical soft skills development.

### Publications

1. GCN-ATO: GCN-Assisted Task Offloading for Multi-Access Edge Computing in Hetnets — IEEE ICC 2025 — Oussama Serhane, H. Moungla  
2. PbCP: A Profit-based Cache Placement Scheme for Next-Generation IoT-based ICN Networks — Computer Communications 2022 — Oussama Serhane, K. Yahiaoui, B. Nour, Rasheed Hussain, Syed Muhammad Ahsan Kazmi, H. Moungla  
3. Energy-aware Cache Placement Scheme for IoT-based ICN Networks — IEEE ICC 2021 — Oussama Serhane, K. Yahiaoui, B. Nour, H. Moungla  
4. A Survey of ICN Content Naming and In-network Caching in 5G and Beyond 2020 Networks — IEEE Internet of Things Journal — Oussama Serhane, K. Yahiaoui, B. Nour, H. Moungla  
5. CnS: A Cache and Split Scheme for 5G-enabled ICN Networks — IEEE ICC 2020 — Oussama Serhane, K. Yahiaoui, B. Nour, H. Moungla  
6. A Label-based Producer Mobility Support in 5G-enabled ICN Networks — IWCMC 2020 — Oussama Serhane, K. Yahiaoui, B. Nour, H. Moungla

### Languages

- Arabic: Mother Tongue
- English: Advanced Level (TOEFL)
- French: B2 Level (TCF)

### Hobbies

Football, Travelling, Swimming

### Projects to Feature

- UAV swarm / MEC projects
- Digital Twin + ICN/NDN
- Robotics projects
- SAHM delivery robot
- QUADBOT
- IoT/Edge projects
- ESI-SBA Virtual Tour
- Fablab projects
- DroneLoad International 2025 – 1st place Junior Category, Paris

---

## 8. Deliverables

Generate the full React project, including:

1. Complete file tree
2. `package.json`
3. `vite.config.ts`
4. Tailwind and shadcn/ui configuration
5. All React components
6. All JSON data files with initial content from this prompt
7. TypeScript types and interfaces
8. README with setup instructions and “How to edit JSON”
9. Cloudflare Pages deployment instructions
10. Asset placeholders and instructions for images/videos/PDF
11. Blog metadata/data model, Markdown renderer, scientific-note template, and instructions for publishing new posts

If the response is too long, split it into parts and continue until the full codebase is delivered.

**Do not invent fake DOIs, awards, publications, or links.** Use `TO_BE_ADDED` for missing data. Use the provided resume/CV data as the source of truth.

---

# END PROMPT