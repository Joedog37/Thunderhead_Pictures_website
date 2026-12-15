/**
 * Thunderhead Pictures - YouTube Video Showcase & Responsive Modal Player
 * Loads and renders video catalogues dynamically with filter tabs and responsive playback.
 */

window.Thunderhead = window.Thunderhead || {};

const YOUTUBE_CHANNEL_ID = 'UCdaLG2eOSy28l-5s31QVKXQ';
const YOUTUBE_FEED_URL = `https://proxy.cors.dev/https://www.youtube.com/feeds/videos.xml?channel_id=${YOUTUBE_CHANNEL_ID}`;
const YOUTUBE_FEED_TIMEOUT_MS = 8000;
const ATOM_NAMESPACE = 'http://www.w3.org/2005/Atom';
const YOUTUBE_NAMESPACE = 'http://www.youtube.com/xml/schemas/2015';
const MEDIA_NAMESPACE = 'http://search.yahoo.com/mrss/';

let activeVideos = [];
let currentCategory = 'all';
let lastFocusedVideoTrigger = null;

document.addEventListener('DOMContentLoaded', () => {
  void initVideos();
});

async function initVideos() {
  const videoGrid = document.getElementById('video-grid');
  const heroPlayBtn = document.getElementById('hero-play-featured-btn');
  const videoModal = document.getElementById('video-modal');
  const modalCloseBtn = document.getElementById('modal-close-btn');
  const modalBackdrop = document.querySelector('.modal-backdrop');

  if (!videoGrid) return;

  // Show loading indicator
  videoGrid.innerHTML = `
    <div class="video-loading" role="status" aria-live="polite">
      <div class="spinner"></div>
      <p>Loading channel productions...</p>
    </div>
  `;

  try {
    activeVideos = await fetchChannelVideos();
  } catch (error) {
    console.warn('⚡ Failed to load the YouTube channel feed. Using the local video catalog.', error);
    try {
      const response = await fetch('data/videos.json', { cache: 'no-store' });
      if (response.ok) {
        const videos = await response.json();
        if (Array.isArray(videos) && videos.length > 0) {
          activeVideos = videos;
        } else {
          console.warn('⚡ Video catalog is empty or invalid. Using embedded fallback video dataset.');
          useFallbackVideos();
        }
      } else {
        console.warn(`⚡ Video catalog request failed with status ${response.status}. Using embedded fallback video dataset.`);
        useFallbackVideos();
      }
    } catch (fallbackError) {
      console.warn('⚡ Using embedded fallback video dataset:', fallbackError);
      useFallbackVideos();
    }
  }

  renderVideoSection(activeVideos);
  setupFeaturedHero(activeVideos);

  function useFallbackVideos() {
    activeVideos = [
      {
        id: "ZYz3fIpPHQQ",
        title: "My Story in Space - Teaser Trailer",
        description: "Official teaser trailer for My Story in Space.",
        thumbnail: "https://img.youtube.com/vi/ZYz3fIpPHQQ/hqdefault.jpg",
        publishedAt: "2024-05-15",
        category: "Trailers & Stories",
        featured: true
      },
      {
        id: "WdA4TpHMpNY",
        title: "s04e18: Deep Dive Chapter 3 for My Story In Space 2",
        description: "Behind the scenes deep-dive and worldbuilding breakdown.",
        thumbnail: "https://img.youtube.com/vi/WdA4TpHMpNY/hqdefault.jpg",
        publishedAt: "2025-11-28",
        category: "Deep Dives & Lore"
      }
    ];
  }

  // Setup modal listeners
  modalCloseBtn?.addEventListener('click', closeVideoModal);
  modalBackdrop?.addEventListener('click', closeVideoModal);

  window.addEventListener('keydown', (e) => {
    if (!videoModal || !videoModal.classList.contains('active')) return;

    if (e.key === 'Escape') {
      closeVideoModal();
    } else if (e.key === 'Tab') {
      trapModalFocus(videoModal, e);
    }
  });

  // Hero Play Button Listener
  heroPlayBtn?.addEventListener('click', (e) => {
    e.preventDefault();
    const featuredVideo = activeVideos.find(v => v.featured) || activeVideos[0];
    if (featuredVideo) {
      openVideoModal(featuredVideo.id, featuredVideo.title);
    }
  });
}

async function fetchChannelVideos() {
  const controller = new AbortController();
  const timeoutId = setTimeout(() => controller.abort(), YOUTUBE_FEED_TIMEOUT_MS);

  try {
    const response = await fetch(YOUTUBE_FEED_URL, {
      cache: 'no-store',
      credentials: 'omit',
      signal: controller.signal
    });
    if (!response.ok) {
      throw new Error(`YouTube feed request failed with status ${response.status}`);
    }

    const feed = new DOMParser().parseFromString(await response.text(), 'application/xml');
    if (feed.getElementsByTagName('parsererror').length > 0) {
      throw new Error('YouTube returned an invalid channel feed');
    }

    const videos = Array.from(feed.getElementsByTagNameNS(ATOM_NAMESPACE, 'entry'))
      .map((entry) => {
        const id = getXmlText(entry, YOUTUBE_NAMESPACE, 'videoId');
        if (!/^[A-Za-z0-9_-]{11}$/.test(id)) return null;

        return {
          id,
          title: getXmlText(entry, ATOM_NAMESPACE, 'title') || 'Untitled YouTube video',
          description: getXmlText(entry, MEDIA_NAMESPACE, 'description'),
          thumbnail: `https://img.youtube.com/vi/${id}/hqdefault.jpg`,
          publishedAt: getXmlText(entry, ATOM_NAMESPACE, 'published'),
          category: 'Latest Uploads',
          featured: false
        };
      })
      .filter(Boolean)
      .sort((a, b) => Date.parse(b.publishedAt) - Date.parse(a.publishedAt));

    if (videos.length === 0) {
      throw new Error('YouTube channel feed contains no usable videos');
    }

    videos[0].featured = true;
    return videos;
  } finally {
    clearTimeout(timeoutId);
  }
}

function getXmlText(parent, namespace, localName) {
  return parent.getElementsByTagNameNS(namespace, localName)[0]?.textContent?.trim() || '';
}

function renderVideoSection(videos) {
  const container = document.querySelector('.section-videos .container');
  const videoGrid = document.getElementById('video-grid');
  if (!videoGrid || !container) return;

  // Extract unique categories for filter tabs
  const categories = ['all', ...new Set(videos.map(v => v.category).filter(Boolean))];

  // Insert or update category filter tabs if not already present
  let filterContainer = document.getElementById('video-filters');
  if (!filterContainer) {
    filterContainer = document.createElement('div');
    filterContainer.id = 'video-filters';
    filterContainer.className = 'filter-tabs';
    filterContainer.setAttribute('role', 'tablist');
    filterContainer.setAttribute('aria-label', 'Filter Videos by Category');

    categories.forEach(cat => {
      const button = document.createElement('button');
      button.type = 'button';
      button.className = `filter-tab-btn ${cat === 'all' ? 'active' : ''}`;
      button.setAttribute('role', 'tab');
      button.setAttribute('aria-selected', cat === 'all' ? 'true' : 'false');
      button.textContent = cat === 'all' ? 'All Videos' : cat;
      button.dataset.category = cat;

      button.addEventListener('click', () => {
        document.querySelectorAll('#video-filters .filter-tab-btn').forEach(btn => {
          btn.classList.remove('active');
          btn.setAttribute('aria-selected', 'false');
        });
        button.classList.add('active');
        button.setAttribute('aria-selected', 'true');
        currentCategory = cat;
        renderVideoCards(videos, cat);
      });

      filterContainer.appendChild(button);
    });

    const header = container.querySelector('.section-header');
    if (header) {
      header.after(filterContainer);
    }
  }

  renderVideoCards(videos, currentCategory);
}

function renderVideoCards(videos, category) {
  const videoGrid = document.getElementById('video-grid');
  if (!videoGrid) return;

  const filtered = category === 'all' 
    ? videos 
    : videos.filter(v => v.category === category);

  if (filtered.length === 0) {
    videoGrid.innerHTML = `
      <div class="empty-state">
        <p>No productions found in this category.</p>
      </div>
    `;
    return;
  }

  videoGrid.innerHTML = filtered.map(video => `
    <article class="video-card" data-video-id="${escapeHtml(video.id)}">
      <div class="video-thumbnail-wrapper">
        <img 
          src="${escapeHtml(video.thumbnail)}" 
          alt="${escapeHtml(video.title)} Video Thumbnail"
          class="video-thumbnail"
          loading="lazy"
          decoding="async"
        />
        <div class="video-overlay" role="button" tabindex="0" aria-label="Play ${escapeHtml(video.title)}">
          <div class="play-button-icon" aria-hidden="true">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
              <path d="M8 5v14l11-7z"/>
            </svg>
          </div>
        </div>
        ${video.category ? `<span class="video-badge">${escapeHtml(video.category)}</span>` : ''}
      </div>
      <div class="video-info">
        <div class="video-meta">
          <time datetime="${escapeHtml(video.publishedAt)}">${formatDate(video.publishedAt)}</time>
          ${video.featured ? '<span class="featured-tag">Featured</span>' : ''}
        </div>
        <h3 class="video-title">${escapeHtml(video.title)}</h3>
        <p class="video-description">${escapeHtml(video.description || '')}</p>
        <div class="video-card-actions">
          <button type="button" class="btn btn-sm btn-outline play-trigger" data-video-id="${escapeHtml(video.id)}" data-video-title="${escapeHtml(video.title)}">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M8 5v14l11-7z"/></svg>
            <span>Watch Video</span>
          </button>
          <a href="https://www.youtube.com/watch?v=${escapeHtml(video.id)}" target="_blank" rel="noopener noreferrer" class="btn btn-sm btn-ghost" aria-label="Open ${escapeHtml(video.title)} on YouTube">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
              <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6m4-3h6v6m-11 5L21 3"/>
            </svg>
          </a>
        </div>
      </div>
    </article>
  `).join('');

  // Attach click listeners to cards and buttons
  videoGrid.querySelectorAll('.video-card').forEach(card => {
    const videoId = card.dataset.videoId;
    const titleEl = card.querySelector('.video-title');
    const title = titleEl ? titleEl.textContent : 'Video';

    const overlay = card.querySelector('.video-overlay');
    const playBtn = card.querySelector('.play-trigger');

    const handlePlay = (e) => {
      e.stopPropagation();
      openVideoModal(videoId, title);
    };

    overlay?.addEventListener('click', handlePlay);
    overlay?.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        handlePlay(e);
      }
    });
    playBtn?.addEventListener('click', handlePlay);
  });
}

function setupFeaturedHero(videos) {
  const featured = videos.find(v => v.featured) || videos[0];
  if (!featured) return;

  const heroSpotlight = document.getElementById('hero-featured-spotlight');
  if (heroSpotlight) {
    heroSpotlight.innerHTML = `
      <div class="hero-featured-card" role="button" tabindex="0" aria-label="Play Featured Release: ${escapeHtml(featured.title)}">
        <div class="hero-featured-thumb-wrap">
          <img src="${escapeHtml(featured.thumbnail)}" alt="Featured Video Thumbnail" class="hero-featured-img" loading="lazy" decoding="async">
          <div class="hero-play-pulse" aria-hidden="true">
            <svg width="28" height="28" viewBox="0 0 24 24" fill="currentColor">
              <path d="M8 5v14l11-7z"/>
            </svg>
          </div>
        </div>
        <div class="hero-featured-info">
          <span class="badge-featured">Featured Production</span>
          <h3 class="hero-featured-title">${escapeHtml(featured.title)}</h3>
          <p class="hero-featured-desc">${escapeHtml(featured.description || '')}</p>
        </div>
      </div>
    `;

    const heroCard = heroSpotlight.querySelector('.hero-featured-card');
    const triggerHeroPlay = () => openVideoModal(featured.id, featured.title);

    heroCard?.addEventListener('click', triggerHeroPlay);
    heroCard?.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        triggerHeroPlay();
      }
    });
  }
}

function openVideoModal(videoId, title) {
  const modal = document.getElementById('video-modal');
  const iframe = document.getElementById('video-modal-iframe');
  const titleEl = document.getElementById('video-modal-title');
  const directLink = document.getElementById('video-modal-direct-link');

  if (!modal || !iframe) return;

  lastFocusedVideoTrigger = document.activeElement;

  if (titleEl) {
    titleEl.textContent = title || 'Thunderhead Production';
  }

  if (directLink) {
    directLink.href = `https://www.youtube.com/watch?v=${videoId}`;
  }

  // Set secure embed URL with autoplay enabled
  iframe.src = `https://www.youtube.com/embed/${videoId}?autoplay=1&rel=0&enablejsapi=1`;
  iframe.title = title || 'YouTube video player';

  modal.classList.add('active');
  modal.setAttribute('aria-hidden', 'false');
  document.body.style.overflow = 'hidden';

  // Set focus to close button
  const closeBtn = document.getElementById('modal-close-btn');
  closeBtn?.focus();
}

function closeVideoModal() {
  const modal = document.getElementById('video-modal');
  const iframe = document.getElementById('video-modal-iframe');

  if (!modal) return;

  modal.classList.remove('active');
  modal.setAttribute('aria-hidden', 'true');
  document.body.style.overflow = '';

  // Clear src to immediately stop playback audio and video
  if (iframe) {
    iframe.src = '';
  }

  if (lastFocusedVideoTrigger && lastFocusedVideoTrigger.isConnected) {
    lastFocusedVideoTrigger.focus();
  }
  lastFocusedVideoTrigger = null;
}

function trapModalFocus(modal, event) {
  const focusable = Array.from(modal.querySelectorAll('a[href], button:not([disabled]), iframe, [tabindex]:not([tabindex="-1"])'));
  if (focusable.length === 0) return;

  const first = focusable[0];
  const last = focusable[focusable.length - 1];
  if (event.shiftKey && (document.activeElement === first || !modal.contains(document.activeElement))) {
    event.preventDefault();
    last.focus();
  } else if (!event.shiftKey && (document.activeElement === last || !modal.contains(document.activeElement))) {
    event.preventDefault();
    first.focus();
  }
}

function formatDate(dateStr) {
  if (!dateStr) return '';
  try {
    const [year, month, day] = dateStr.split('-');
    const date = new Date(year, month - 1, day || 1);
    return date.toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: day ? 'numeric' : undefined
    });
  } catch (e) {
    return dateStr;
  }
}

function escapeHtml(str) {
  if (!str) return '';
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#039;');
}
