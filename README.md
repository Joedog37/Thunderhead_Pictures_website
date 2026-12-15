# Thunderhead Pictures Website

Official digital headquarters and creator portfolio for **Thunderhead Pictures** and author **Joseph Rice**.

The platform showcases independent films, YouTube video productions, published books on Lulu, audiobooks, and community contact channels with zero runtime dependencies and instant load performance.

---

## ⚡ Architecture & Features

- **Pure Web Standards**: Built with semantic HTML5, modern CSS3 variables, and vanilla JavaScript for 100% uptime, zero build churn, and instantaneous (<1.0s) load speed.
- **Dynamic YouTube Media Showcase**: Latest channel uploads are loaded from YouTube's public RSS feed through the `cors.dev` CORS proxy, with `data/videos.json` and embedded videos as fallbacks.
- **Lulu Author Spotlight Integration**: Direct purchasing channels for official print/digital editions (*Peaches & Banana Hope*, *My Story in Space*, *My Story In Space 2: Tammy & Hannah Burden Adventures*) with excerpt reading modals.
- **Audiobook & Podcast Support**: Integrated audio distribution metadata and support for podcast streaming expansions.
- **Full SEO & Structured Data**: Pre-configured JSON-LD Schema.org graphs (`Person`, `Book`, `VideoObject`, `Organization`), Open Graph cards, and Twitter tags.
- **Self-Hosting Ready**: Ultra-lightweight Docker Compose setup (<15MB RAM footprint) designed for **TrueNAS** and **Tailscale**.

---

## 📁 Project Structure

```
Thunderhead Pictures website/
├── index.html               # Main website entry point
├── podcast.html             # Dedicated podcast hub & Anchor audio stream
├── films.html               # Dedicated films, series & playlist showcase
├── books.html               # Dedicated author reading room & bibliography
├── PLAN.md                  # Project specification, architecture & roadmap
├── README.md                # Hosting & deployment documentation
├── docker-compose.yml       # Docker Compose setup for TrueNAS / local hosting
├── nginx.conf               # Lightweight Nginx web server configuration
├── package.json             # Development scripts & metadata
├── css/
│   └── styles.css           # Global stylesheet, design tokens, responsive layout
├── js/
│   ├── main.js              # Application bootstrapper
│   ├── nav.js               # Responsive navigation & mobile menu
│   ├── youtube.js           # YouTube video feed parser & modal player
│   ├── books.js             # Book rendering, category filtering & excerpt reader
│   └── contact.js           # Form validation & feedback
├── data/
│   ├── books.json           # Catalog of published/upcoming books & audiobooks
│   └── videos.json          # Video catalog & offline feed cache
├── templates/
│   └── newsletter-template.html # Responsive email newsletter template
└── assets/
    ├── images/
    │   ├── author/          # Author portrait photo
    │   ├── books/           # High-resolution book covers
    │   └── logo/            # High-resolution brand marks & logos
    └── icons/               # Multi-resolution favicons & touch icons
```

---

## 🚀 Running Locally

### Option 1: Live Preview (Node.js)
```bash
npm start
```
Opens the website at `http://localhost:3000` or `http://localhost:8080`.

### Option 2: Docker Compose
```bash
docker compose up -d
```
The website is immediately available at `http://localhost:8080`.

---

## 🖥️ TrueNAS SCALE & CORE Deployment

### Method 1: Docker Compose on TrueNAS SCALE (Recommended)
1. Copy the project folder into your TrueNAS ZFS dataset (e.g. `/mnt/tank/apps/thunderhead-pictures`).
2. In TrueNAS SCALE, navigate to **Apps** → **Launch Docker Image** or use **Dockge / Portainer / Custom App**.
3. Select **Docker Compose** and point it to the directory or paste the contents of `docker-compose.yml`:
   ```yaml
   version: '3.8'
   services:
     thunderhead-pictures:
       image: nginx:alpine
       container_name: thunderhead_pictures
       restart: unless-stopped
       ports:
         - "8080:80"
       volumes:
         - /mnt/tank/apps/thunderhead-pictures:/usr/share/nginx/html:ro
         - /mnt/tank/apps/thunderhead-pictures/nginx.conf:/etc/nginx/conf.d/default.conf:ro
   ```
4. Click **Deploy**. The site will run continuously consuming under 15MB of RAM.

### Method 2: Live Updates via SMB Share
- Share the project dataset over SMB/NFS on TrueNAS.
- When you update `data/books.json`, `data/videos.json`, or add new images over your home network, the website updates **immediately** without needing to restart the container.

---

## 🔒 Tailscale Remote Access & Free Public HTTPS

Because you use **Tailscale**, you can access and share your website without port forwarding:

### 1. Private Access (Tailnet)
Access your website securely from any device connected to your Tailscale network using your TrueNAS MagicDNS address:
```text
https://<your-truenas-magicdns-name>:8080
```

### 2. Free Public HTTPS via Tailscale Funnel
To make your TrueNAS-hosted website securely accessible to the public with a free SSL certificate:
```bash
tailscale funnel --bg 8080
```
Your website will be live globally at `https://<your-node-name>.ts.net` with automatic HTTPS encryption and zero hosting costs!

---

## ✍️ How to Update Website Content

- **Add/Edit Books & Audiobooks**: Open `data/books.json` and add or edit title, synopsis, excerpt, cover image, and store links.
- **Add/Edit Featured Videos**: Open `data/videos.json` and add your YouTube video ID, title, and release category.
- **Edit Biography & Milestones**: Update the `<section id="about">` in `index.html`.

---

## 🗺️ Roadmap & Multi-Page Expansion

- **✓ Step 1**: Project Scaffolding & Responsive Layout System
- **✓ Step 2**: Dynamic YouTube Media Showcase & Hero Hub
- **✓ Step 3**: Author Portfolio & Book Catalog (Lulu Store Sync)
- **✓ Step 4**: About Brand Narrative & Community Hub
- **✓ Step 5**: SEO, Social Meta Cards, JSON-LD Structured Data & Performance
- **✓ Step 6**: Docker Compose & TrueNAS Server Deployment Configuration
- **✓ Step 7**: Audiobook Showcase, Podcast Hub, & Multi-Page Expansion (`books.html`, `podcast.html`, and `films.html`)
