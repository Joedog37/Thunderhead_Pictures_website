---
sessionId: session-260924-151123-ygos
---

# Requirements

### Overview & Goals
The Thunderhead Pictures Website serves as the central digital headquarters and primary conversion engine for the creator's dual creative pursuits: filmmaking/YouTube video production and book authorship. 

The primary objective is to maximize aggregate utility for both the creator and the audience by:
1. **Unifying Brand Value**: Providing a singular, cohesive destination where viewers can discover books and readers can explore video content, maximizing cross-medium audience transfer.
2. **Minimizing Operational Overhead**: Automating YouTube video showcasing and utilizing structured data for book catalogs to eliminate repetitive maintenance.
3. **Optimizing Audience Experience**: Delivering instantaneous load speeds, zero friction navigation, and responsive accessibility across all devices.

### Scope
#### In Scope
- **Semantic Static Website**: Built with pure HTML5, modern CSS3, and vanilla JavaScript for maximum efficiency, instant loading, and zero runtime dependencies.
- **Dynamic YouTube Video Integration**: Automated video showcase pulling recent channel releases with fallback dataset and responsive embed viewer.
- **Comprehensive Book & Author Portfolio**: Dedicated showcase for published and upcoming books with synopses, excerpts, purchase links, audiobook distribution notes, and series guides.
- **Creator Bio & Brand Narrative**: Engaging "About Thunderhead Pictures" section establishing credibility and creative identity.
- **Audiobook & Podcast Integration**: Discovery hub for the official audiobook edition of *My Story in Space* across audio providers and creator podcast episodes.
- **Social & Community Conversion Hub**: Direct links to YouTube channel, social platforms, and contact channel.
- **Search Engine & Social Media Optimization**: Complete metadata, Open Graph cards, and Schema.org structured data to maximize organic discoverability.

#### Out of Scope
- Server-side backend databases or heavy CMS dependencies (unnecessary operational overhead for a static showcase site).
- Custom direct e-commerce checkout (outbound affiliate/retailer links such as Amazon, Barnes & Noble, or Bookshop provide higher net conversion with zero inventory management burden).
- User authentication and member-only login portals.

### User Stories
- **As a YouTube Viewer**, I want to discover the creator's written books and creative background so that I can support their work beyond video content.
- **As a Book Reader**, I want to browse the author's full bibliography, read sample excerpts, and find direct purchasing links so that I can acquire their books with minimal effort.
- **As a First-Time Visitor**, I want to quickly understand what Thunderhead Pictures creates and watch top featured videos so that I can decide to subscribe and follow.
- **As the Creator**, I want new YouTube videos to appear on the site with minimal manual intervention so that my time remains focused on creating high-value content.

### Functional Requirements
- **FR-1: Global Navigation & Brand Header**: Responsive navigation header with brand logo, smooth-scrolling anchors to `#videos`, `#books`, `#about`, `#contact`, and mobile drawer menu.
- **FR-2: Dynamic Video Showcase**:
  - Hero banner featuring the primary channel release / flagship production with direct play capability.
  - Video grid rendering latest uploads with thumbnails, title, duration/date, and modal video player.
  - Client-side feed processor fetching channel updates with structured fallback support in `data/videos.json`.
- **FR-3: Interactive Book Catalog**:
  - Book grid rendering book covers, titles, series info, short blurb, and primary "Buy Now" / "Read Excerpt" actions.
  - Detail modal allowing visitors to read longer synopses and preview chapters.
  - Filter by status (Published, Coming Soon, Series).
- **FR-4: Creator Bio & Milestones**: Multi-column responsive section detailing the creator's mission, creative philosophy, and notable achievements.
- **FR-5: Contact & Community Hub**: Accessible contact form markup with client-side validation and verified social media links.
- **FR-6: SEO & Structured Data**: Pre-configured JSON-LD metadata for `Person`, `Book`, `VideoObject`, and `Organization`.

### Non-Functional Requirements
- **Performance**: Near-instantaneous page load (< 1.0s first contentful paint) achieved through zero external framework dependencies and native browser standards.
- **Accessibility**: Full WCAG 2.1 AA compliance (accessible color contrast, keyboard navigable modals, semantic landmarks, and ARIA attributes).
- **Responsive Design**: Fluid adaptability across mobile (< 640px), tablet (640px–1024px), and desktop (> 1024px) viewports.
- **Cost & Reliability**: 100% static hosting compatibility (GitHub Pages, Cloudflare Pages, Netlify, or Vercel) for zero hosting cost and 99.99% uptime.

# Technical Design

### Current Implementation
The current repository is an uninitialized project containing a baseline `package.json` and a placeholder `index.js`. There are no legacy code constraints, allowing us to implement an optimal, lightweight, zero-waste architecture from the ground up.

### Key Decisions
1. **Architecture — Static Vanilla Stack (HTML5 + Modern CSS + Vanilla JS)**:
   - *Rationale*: A creator portfolio site requires maximum uptime, instant load times, zero build pipeline failures, and long-term stability. Vanilla web standards eliminate build tooling churn and ensure frictionless deployment on any static hosting platform.
2. **Styling Strategy — Custom CSS with CSS Variables**:
   - *Rationale*: Custom design system using CSS variables for dark/cinematic theming (slate/charcoal background, thunderhead blue/gold accents, clear typography) without pulling in bulky 100KB+ CSS frameworks.
3. **Data Decoupling — Structured Local Data Files (`data/`) with API Feed Aggregation**:
   - *Rationale*: Storing book metadata and fallback video playlists in standalone JSON files allows the creator to add new books or edit descriptions in seconds without modifying HTML templates.
4. **Media Handling — Responsive Video Embed Player**:
   - *Rationale*: Using iframe embeds with lazy loading prevents heavy media payloads from slowing down initial page load while providing seamless in-page playback.
5. **Deployment Strategy — Docker Compose for TrueNAS & Self-Hosting**:
   - *Rationale*: Providing an ultra-lightweight Nginx container setup (< 20MB RAM) ensures turnkey deployment on TrueNAS SCALE/CORE or any container runtime while preserving hot-reload capability via mounted datasets.

### Data Models / Contracts

#### `data/books.json`
```json
[
  {
    "id": "book-1",
    "title": "Title of the Book",
    "series": "Series Name (Book 1)",
    "coverImage": "assets/images/books/book-1.jpg",
    "status": "published",
    "synopsis": "A gripping description of the book...",
    "excerpt": "Chapter 1 excerpt text preview...",
    "publishedDate": "2024-01-15",
    "links": [
      { "store": "Amazon", "url": "https://amazon.com/..." },
      { "store": "Barnes & Noble", "url": "https://barnesandnoble.com/..." }
    ]
  }
]
```

#### `data/videos.json` (Structured Fallback & Channel Cache)
```json
[
  {
    "id": "dQw4w9WgXcQ",
    "title": "Latest Production Title",
    "description": "Short description of the video release.",
    "thumbnail": "https://img.youtube.com/vi/dQw4w9WgXcQ/maxresdefault.jpg",
    "publishedAt": "2024-03-01",
    "category": "Short Film"
  }
]
```

### Components
- **`Header & Navigation` (`js/nav.js`)**: Handles sticky navigation, smooth scroll anchors, and mobile drawer toggling.
- **`Hero Section`**: Visual centerpiece introducing Thunderhead Pictures with dual call-to-actions ("Watch Latest Film" and "Explore Books").
- **`Video Showcase` (`js/youtube.js`)**: Manages video cards, channel video feed hydration, and modal player overlay.
- **`Book Catalog` (`js/books.js`)**: Loads and renders book collections from `data/books.json` with excerpt preview modal.
- **`Bio & Story Section`**: Grid layout for filmmaker & author biography and visual highlights.
- **`Contact & Community` (`js/contact.js`)**: Form validation, social channel links, and community newsletter CTA.

### File Structure
```
Thunderhead Pictures website/
├── index.html               # Main single-page application entry point
├── package.json             # Project metadata and local preview scripts
├── docker-compose.yml       # Container deployment configuration for TrueNAS
├── nginx.conf               # Lightweight web server configuration
├── css/
│   ├── styles.css           # Global stylesheet, design tokens, resets
│   ├── layout.css           # Grid systems, containers, header & footer
│   └── components.css       # Video cards, book catalog, modals, buttons
├── js/
│   ├── main.js              # Application bootstrapper
│   ├── nav.js               # Responsive navigation & scroll handlers
│   ├── youtube.js           # YouTube feed parsing & modal video playback
│   ├── books.js             # Book rendering, filtering, excerpt viewer
│   └── contact.js           # Form interaction & client validation
├── data/
│   ├── books.json           # Catalog of books and author works
│   └── videos.json          # Featured video catalog & fallback feed
└── assets/
    ├── images/              # Covers, banners, logos, author portrait
    └── icons/               # SVG icons (YouTube, Book, Socials, Close)
```

### Architecture Diagram
```mermaid
graph LR
    User[Visitor / Browser] --> HTML[index.html]
    HTML --> CSS[css/styles.css]
    HTML --> JS[js/main.js]
    JS --> Nav[js/nav.js]
    JS --> YT[js/youtube.js]
    JS --> Books[js/books.js]
    JS --> Contact[js/contact.js]
    YT --> LocalVideos[data/videos.json]
    YT --> YTFeed[YouTube Feed / oEmbed]
    Books --> LocalBooks[data/books.json]
```

### Risks & Mitigations
- **Risk**: YouTube public feed rate limiting or CORS blocking in client-side requests.
  - *Mitigation*: Gracefully fall back to local cached `data/videos.json` so the video gallery remains 100% operational at all times without broken UI states.
- **Risk**: Large image files for book covers and banners causing sluggish mobile performance.
  - *Mitigation*: Enforce modern WebP/compressed formats with explicit `width`/`height` and `loading="lazy"` attributes.

# Testing

### Validation Approach
Verification focuses on maximizing end-user utility: ensuring that every component loads without errors, all interactive elements function smoothly, and cross-device performance remains optimal.

### Key Scenarios
1. **Dynamic Media Rendering**:
   - Verify that the video showcase loads video items from `data/videos.json` and renders thumbnail, title, and date accurately.
   - Verify that clicking a video card opens the responsive video player modal with proper iframe embedding.
   - Verify modal close triggers (ESC key, clicking outside modal, clicking close button).
2. **Book Catalog & Excerpt Interaction**:
   - Verify that all books from `data/books.json` render in the catalog with correct cover images, synopses, and purchase links.
   - Verify that clicking "Read Excerpt" opens the reader preview modal with legible formatting.
   - Verify that external retailer links open safely in new tabs (`target="_blank"` with `rel="noopener noreferrer"`).
3. **Navigation & Mobile Responsiveness**:
   - Test smooth scrolling across all anchor links (`#videos`, `#books`, `#about`, `#contact`).
   - Test mobile viewport (< 640px) hamburger menu toggle and navigation state transitions.
4. **Form Validation & Feedback**:
   - Verify that the contact form validates required email and message fields before submission.
   - Verify clear user feedback on simulated submission.

### Edge Cases
- **Missing or Delayed Feed Response**: System falls back seamlessly to `data/videos.json` with zero visual glitches.
- **Empty Book List / Single Book State**: Book catalog layout displays cleanly whether there is 1 book or 20 books.
- **Long Text / Varying Book Synopsis Lengths**: CSS clamp and card overflow handling prevent layout clipping on long descriptions.
- **Slow Network Connection**: Lazy loading prevents bandwidth starvation; layout shifts are prevented by pre-allocated aspect ratios.

# Delivery Steps

### ✓ Step 1: Project Scaffolding & Responsive Layout System (COMPLETED)
A clean, responsive static website shell with cohesive typography, visual hierarchy, and global navigation is established.

- Create `index.html` with semantic HTML5 structure containing header navigation, main content sections, and footer.
- Create `css/styles.css` establishing CSS custom properties for theming (color palette, typography scale, spacing variables), modern resets, and responsive container utilities.
- Implement mobile-responsive navigation bar with accessible mobile menu toggle in `js/nav.js`.
- Add baseline accessibility attributes (ARIA labels, skip-to-content links, responsive viewport meta tags).

### ✓ Step 2: Creator Hub Hero & Dynamic YouTube Media Showcase (COMPLETED)
Visitors can view the latest videos, featured channel highlights, and interactive video embeds fetched automatically.

- Create `data/videos.json` and a lightweight client-side fetch script in `js/youtube.js` using YouTube channel feeds (or public oEmbed endpoint) with a structured fallback dataset to ensure zero downtime.
- Implement a Hero section highlighting the latest/featured YouTube production with direct call-to-action to subscribe.
- Build a responsive Video Showcase Grid in `index.html` displaying video thumbnails, titles, publication dates, and a modal/inline responsive iframe player.
- Style video cards with hover micro-interactions and smooth play transitions in `css/styles.css`.

### ✓ Step 3: Author Portfolio & Book Catalog Module (COMPLETED)
Readers can browse published and upcoming books, read excerpts, and access direct retailer links with verified Lulu catalog sync.

- Sync official Lulu spotlight books (*Peaches Banana Hope*, *My Story in Space 1*, *My Story in Space 2: Tammy Hannah Burden Adventures*) with exact cover images, descriptions, page counts, and direct Lulu store links in `data/books.json`.
- Implement category filtering (e.g., All Works, Sci-Fi Novels, Illustrated/Children's, Hardcover/Paperback/eBook).
- Build `js/books.js` to render book cards and interactive detail/excerpt modals dynamically with direct Lulu purchase buttons.
- Style the literary showcase in `css/styles.css` with clean reading typography and prominent store/retailer action buttons.

### ✓ Step 4: About, Brand Story, & Community Contact Hub (COMPLETED)
Visitors and collaborators can learn about Thunderhead Pictures and easily reach out across social and contact channels.

- Implement the About & Creative Story section highlighting the author and filmmaker background, brand mission, author portrait (`assets/images/author/author-portrait.jpg`), and milestones.
- Build a Contact & Social Links section with validated contact form markup and direct links to YouTube, social profiles, and mailing list sign-up.
- Create `js/contact.js` for client-side form validation and feedback notifications.
- Implement sticky footer with copyright, navigation links, and social icon links in `index.html` and `css/styles.css`.

### ✓ Step 5: SEO, Performance Optimization, & Cross-Device Verification
The website delivers maximum load speed, high search discoverability, and flawless cross-browser compatibility.

- Configure Open Graph metadata, Twitter Cards, JSON-LD structured data (Schema.org for Author, Books, and VideoObject), and semantic metadata in `index.html`.
- Optimize asset loading strategies (lazy loading for images and video iframes, optimized font loading, minimal render-blocking resources).
- Perform end-to-end responsive layout validation across mobile, tablet, and desktop viewports.

### ✓ Step 6: Docker Compose & TrueNAS Server Deployment Configuration
The website is packaged with a lightweight Docker Compose container setup for instant local hosting and deployment to TrueNAS.

- Create `docker-compose.yml` leveraging an optimized `nginx:alpine` image with volume mapping to project files for hot-reloading.
- Configure custom lightweight Nginx configuration (`nginx.conf`) with optimal gzip compression, caching headers, and security defaults.
- Document TrueNAS SCALE App / Custom App deployment guidelines, Tailscale Funnel / MagicDNS routing, and SMB dataset mapping in `README.md`.

### ✓ Step 7: Audiobook Showcase, Podcast Hub, & Multi-Page Expansion
The platform is extended beyond the single-page layout to include dedicated multi-page hubs for audiobooks, podcast episodes, and extended reading materials.

- Add audiobook streaming/purchase links for *My Story in Space* across major audio providers (Audible, Spotify, Apple, Google).
- Build dedicated creator podcast showcase module with episode player embeds and RSS feed integration.
- Structure modular multi-page templates (`books.html`, `podcast.html`, `films.html`) preserving shared global header/footer navigation.