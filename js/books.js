/**
 * Thunderhead Pictures - Book Catalog & Excerpt Reader Engine
 * Dynamic book portfolio rendering, category filtering, and modal excerpt reader.
 */

(function () {
  'use strict';

  // Fallback book catalog if fetch fails or runs via file:// protocol
  const FALLBACK_BOOKS = [
    {
      id: "peaches-banana-hope",
      title: "Peaches & Banana Hope",
      series: "Illustrated & Story Work",
      category: "Illustrated / Fiction",
      status: "published",
      coverImage: "assets/images/books/peaches-banana-hope.jpg",
      tagline: "A heartwarming and imaginative journey of resilience, wonder, and friendship.",
      synopsis: "Peaches & Banana Hope brings an imaginative, heartwarming story to life with vivid character charm and emotional depth. Published in 2025 as a premium hardcover edition, this captivating work weaves themes of hope, connection, and discovery across memorable storyscapes.",
      excerpt: "### Opening Chapter: The Journey Begins\n\nThe morning mist hung low over the orchard, carrying the crisp scent of fresh dew and ripe fruit. In the quiet stillness before dawn, every rustle among the leaves felt like the beginning of an adventure.\n\n\"Are you ready?\" a small voice asked, peering through the branches.\n\nThere was no turning back now. The world outside the canopy was vast, untamed, and filled with questions waiting to be answered.",
      publishedDate: "2025",
      pages: "Hardcover Edition",
      featured: true,
      links: [
        {
          store: "Order Hardcover on Lulu",
          url: "https://www.lulu.com/shop/joseph-rice/peaches-banana-hope/hardcover/product-w47ywkv.html",
          primary: true,
          badge: "Direct from Author (Lulu)"
        },
        {
          store: "Joseph Rice Lulu Spotlight",
          url: "https://www.lulu.com/spotlight/josephrice",
          primary: false,
          badge: "Author Catalog"
        }
      ]
    },
    {
      id: "my-story-in-space-1",
      title: "My Story in Space",
      series: "My Story in Space Series (Book 1)",
      category: "Sci-Fi Novel",
      status: "published",
      coverImage: "assets/images/books/my-story-in-space-1.jpg",
      tagline: "An extraordinary journey across the uncharted cosmos.",
      synopsis: "Set in a vast and unforgiving galaxy, My Story in Space chronicles personal trials, unexpected cosmic encounters, and interstellar survival. When distant horizons beckon, ordinary resolve is tested against cosmic wonders and lurking perils in deep space.",
      excerpt: "### Chapter 1: The First Jump\n\nThe hum of the drive coils resonated through the bulkhead, a steady vibration that felt more like a heartbeat than machinery. Beyond the viewports, the starfields stretched into infinity—sharp pinpricks of light suspended in absolute black.\n\n\"All stations report green,\" the console chimed softly.\n\nI looked down at the navigation coordinates. Every journey begins with a single calculation, but out here at the edge of known space, a degree of error meant drifting forever between the stellar drifts. With a final breath, I engaged the sub-light throttle.\n\nThe stars didn't streak—they blossomed.",
      publishedDate: "2021",
      pages: "Paperback, Hardcover & Audiobook",
      hasAudiobook: true,
      featured: true,
      links: [
        {
          store: "Buy Paperback on Lulu",
          url: "https://www.lulu.com/shop/joseph-rice/my-story-in-space/paperback/product-18967926.html",
          primary: true,
          badge: "Direct from Author (Lulu)"
        },
        {
          store: "Buy Paperback on Amazon",
          url: "https://www.amazon.com/My-Story-Space-Joseph-Rice/dp/138791653X",
          primary: false,
          badge: "Amazon Paperback"
        },
        {
          store: "Audible & Amazon Audiobook",
          url: "https://www.amazon.com/My-Story-in-Space/dp/B09C6PCCB7",
          primary: false,
          badge: "Audiobook & Audible"
        },
        {
          store: "Joseph Rice Lulu Spotlight",
          url: "https://www.lulu.com/spotlight/josephrice",
          primary: false,
          badge: "Author Catalog"
        }
      ]
    },
    {
      id: "my-story-in-space-2",
      title: "My Story In Space 2: Tammy & Hannah Burden Adventures",
      series: "My Story in Space Series (Book 2)",
      category: "Sci-Fi Novel",
      status: "published",
      coverImage: "assets/images/books/my-story-in-space-2.jpg",
      tagline: "The saga continues with thrilling new adventures across deep space frontiers.",
      synopsis: "Continuing the saga of My Story in Space, Book 2 follows the Tammy & Hannah Burden Adventures into deeper uncharted territories. Confronting new orbital anomalies, space hazards, and distant cosmic mysteries, the crew must rely on quick thinking and steadfast courage.",
      excerpt: "### Chapter 1: Signals from the Void\n\nThe sensor array pulsed with an irregular rhythm—a beacon where stellar charts showed only empty vacuum.\n\n\"Sensors can't penetrate the atmospheric fringe,\" Tammy noted, adjusting the telemetry monitors. But we had traveled too far across the void to turn back now.\n\nWhatever was waiting in the silence was about to wake up.",
      publishedDate: "2022",
      pages: "Hardcover & eBook",
      featured: true,
      links: [
        {
          store: "Buy Hardcover on Lulu",
          url: "https://www.lulu.com/shop/joseph-rice/my-story-in-space-2/hardcover/product-6dvrne.html",
          primary: true,
          badge: "Hardcover on Lulu"
        },
        {
          store: "Buy on Amazon",
          url: "https://www.amazon.com/My-Story-Space-Joseph-Rice/dp/1678054542",
          primary: false,
          badge: "Amazon Edition"
        },
        {
          store: "Kindle eBook on Amazon",
          url: "https://www.amazon.com/My-Story-Space-Hannah-Adventures-ebook/dp/B0B7C5W792",
          primary: false,
          badge: "Amazon Kindle"
        },
        {
          store: "Get eBook Edition",
          url: "https://www.lulu.com/shop/joseph-rice/my-story-in-space-2-tammy-hannah-burden-adventures/ebook/product-gmdrwy.html",
          primary: false,
          badge: "eBook Edition"
        },
        {
          store: "Joseph Rice Lulu Spotlight",
          url: "https://www.lulu.com/spotlight/josephrice",
          primary: false,
          badge: "Author Catalog"
        }
      ]
    }
  ];

  let booksData = [];
  let currentFilter = 'all';
  let activeBook = null;
  let lastFocusedElement = null;

  // DOM Elements
  const bookGrid = document.getElementById('book-grid');
  const bookModal = document.getElementById('book-modal');
  const bookModalBackdrop = bookModal ? bookModal.querySelector('.modal-backdrop') : null;
  const bookModalCloseBtn = document.getElementById('book-modal-close-btn');

  /**
   * Initialize book portfolio
   */
  async function initBooks() {
    if (!bookGrid) return;

    try {
      const response = await fetch('data/books.json', { cache: 'no-store' });
      if (response.ok) {
        booksData = await response.json();
      } else {
        booksData = FALLBACK_BOOKS;
      }
    } catch (e) {
      console.warn('Loading fallback books data:', e);
      booksData = FALLBACK_BOOKS;
    }

    renderCategoryTabs();
    renderBookGrid();
    setupModalEvents();
  }

  /**
   * Render category filter tabs
   */
  function renderCategoryTabs() {
    const sectionContainer = bookGrid.closest('.container');
    if (!sectionContainer) return;

    // Check if tabs already exist
    let tabsContainer = sectionContainer.querySelector('.book-filter-tabs');
    if (!tabsContainer) {
      tabsContainer = document.createElement('div');
      tabsContainer.className = 'filter-tabs book-filter-tabs';
      tabsContainer.setAttribute('role', 'tablist');
      tabsContainer.setAttribute('aria-label', 'Filter books by category');

      const categories = [
        { id: 'all', label: 'All Works' },
        { id: 'Sci-Fi Novel', label: 'Sci-Fi Novels & Series' },
        { id: 'Illustrated / Fiction', label: 'Illustrated & Fiction' },
        { id: 'upcoming', label: 'Upcoming Releases' }
      ];

      tabsContainer.innerHTML = categories.map(cat => `
        <button type="button" 
                class="filter-tab-btn ${cat.id === currentFilter ? 'active' : ''}" 
                data-category="${cat.id}"
                role="tab"
                aria-selected="${cat.id === currentFilter}">
          ${escapeHtml(cat.label)}
        </button>
      `).join('');

      tabsContainer.addEventListener('click', (e) => {
        const btn = e.target.closest('.filter-tab-btn');
        if (!btn) return;

        tabsContainer.querySelectorAll('.filter-tab-btn').forEach(b => {
          b.classList.remove('active');
          b.setAttribute('aria-selected', 'false');
        });

        btn.classList.add('active');
        btn.setAttribute('aria-selected', 'true');
        currentFilter = btn.dataset.category;
        renderBookGrid();
      });

      // Insert tabs right before the book grid
      bookGrid.parentNode.insertBefore(tabsContainer, bookGrid);
    }
  }

  /**
   * Render action buttons for individual book cards
   */
  function renderCardActionButtons(book, isUpcoming) {
    const previewBtn = `
      <button type="button" class="btn btn-secondary btn-sm btn-preview-trigger" data-book-id="${escapeHtml(book.id)}">
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">
          <path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"></path>
          <path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"></path>
        </svg>
        <span>Read Excerpt</span>
      </button>
    `;

    const links = book.links || [];
    const luluLink = links.find(l => l.store.toLowerCase().includes('lulu'));
    const amazonLink = links.find(l => l.store.toLowerCase().includes('amazon') && !l.store.toLowerCase().includes('kindle'));
    const kindleLink = links.find(l => l.store.toLowerCase().includes('kindle'));

    let storeButtons = '';

    if (luluLink) {
      storeButtons += `
        <a href="${escapeHtml(luluLink.url)}" 
           target="_blank" 
           rel="noopener noreferrer" 
           class="btn btn-lulu btn-sm"
           title="Order on Lulu Bookstore">
          <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">
            <circle cx="9" cy="21" r="1"></circle>
            <circle cx="20" cy="21" r="1"></circle>
            <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"></path>
          </svg>
          <span>${isUpcoming ? 'Lulu Channel' : 'Buy on Lulu'}</span>
        </a>
      `;
    }

    if (amazonLink) {
      storeButtons += `
        <a href="${escapeHtml(amazonLink.url)}" 
           target="_blank" 
           rel="noopener noreferrer" 
           class="btn btn-amazon btn-sm"
           title="Order on Amazon">
          <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">
            <path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"></path>
            <line x1="3" y1="6" x2="21" y2="6"></line>
            <path d="M16 10a4 4 0 0 1-8 0"></path>
          </svg>
          <span>Buy on Amazon</span>
        </a>
      `;
    } else if (kindleLink) {
      storeButtons += `
        <a href="${escapeHtml(kindleLink.url)}" 
           target="_blank" 
           rel="noopener noreferrer" 
           class="btn btn-amazon btn-sm"
           title="Order on Amazon Kindle">
          <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">
            <path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"></path>
            <line x1="3" y1="6" x2="21" y2="6"></line>
            <path d="M16 10a4 4 0 0 1-8 0"></path>
          </svg>
          <span>Amazon Kindle</span>
        </a>
      `;
    }

    return previewBtn + storeButtons;
  }

  /**
   * Render book cards grid
   */
  function renderBookGrid() {
    if (!bookGrid) return;

    let filtered = booksData;
    if (currentFilter === 'upcoming') {
      filtered = booksData.filter(b => b.status === 'upcoming');
    } else if (currentFilter !== 'all') {
      filtered = booksData.filter(b => b.category === currentFilter);
    }

    if (!filtered || filtered.length === 0) {
      bookGrid.innerHTML = `
        <div class="empty-state" style="grid-column: 1 / -1; text-align: center; padding: 3rem 1rem; color: var(--text-muted);">
          <p>No books found for this category at the moment.</p>
        </div>
      `;
      return;
    }

    bookGrid.innerHTML = filtered.map(book => {
      const isUpcoming = book.status === 'upcoming';

      return `
        <article class="book-card" data-book-id="${escapeHtml(book.id)}" tabindex="-1">
          <div class="book-cover-wrap">
            <img src="${escapeHtml(book.coverImage)}" 
                 alt="Book Cover: ${escapeHtml(book.title)}" 
                 class="book-cover-img" 
                 loading="lazy"
                 decoding="async">
            <span class="book-status-badge ${isUpcoming ? 'badge-upcoming' : 'badge-published'}">
              ${isUpcoming ? 'Coming Soon' : 'Available Now'}
            </span>
            <div class="book-cover-overlay">
              <button type="button" class="btn btn-primary btn-sm btn-preview-trigger" data-book-id="${escapeHtml(book.id)}">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">
                  <path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"></path>
                  <path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"></path>
                </svg>
                <span>Read Excerpt</span>
              </button>
            </div>
          </div>

          <div class="book-info">
            <div class="book-meta">
              <span class="book-series">${escapeHtml(book.series || book.category)}</span>
              <span class="book-pages">${escapeHtml(book.pages || '')}</span>
            </div>

            <h3 class="book-title">${escapeHtml(book.title)}</h3>
            <p class="book-tagline">${escapeHtml(book.tagline || '')}</p>
            <p class="book-synopsis-preview">${escapeHtml(book.synopsis)}</p>

            <div class="book-actions">
              ${renderCardActionButtons(book, isUpcoming)}
            </div>
          </div>
        </article>
      `;
    }).join('');

    // Attach click events for book preview buttons
    bookGrid.querySelectorAll('.btn-preview-trigger').forEach(btn => {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        const bookId = btn.getAttribute('data-book-id');
        openBookModal(bookId, btn);
      });
    });

    // Also allow clicking book cards
    bookGrid.querySelectorAll('.book-card').forEach(card => {
      card.addEventListener('click', (e) => {
        if (e.target.closest('a') || e.target.closest('button')) return;
        const bookId = card.getAttribute('data-book-id');
        openBookModal(bookId, card);
      });
    });
  }

  /**
   * Open the book detail & excerpt reader modal
   */
  function openBookModal(bookId, triggerElement) {
    if (!bookModal) return;

    activeBook = booksData.find(b => b.id === bookId);
    if (!activeBook) return;

    lastFocusedElement = triggerElement || document.activeElement;

    // Populate modal contents
    const modalTitle = document.getElementById('book-modal-title');
    const modalCover = document.getElementById('book-modal-cover');
    const modalSeries = document.getElementById('book-modal-series');
    const modalTagline = document.getElementById('book-modal-tagline');
    const modalSynopsis = document.getElementById('book-modal-synopsis');
    const modalExcerpt = document.getElementById('book-modal-excerpt');
    const modalStoreLinks = document.getElementById('book-modal-store-links');

    if (modalTitle) modalTitle.textContent = activeBook.title;
    if (modalCover) {
      modalCover.src = activeBook.coverImage;
      modalCover.alt = `Cover of ${activeBook.title}`;
    }
    if (modalSeries) modalSeries.textContent = `${activeBook.series || activeBook.category} • ${activeBook.publishedDate || 'Published'}`;
    if (modalTagline) modalTagline.textContent = activeBook.tagline || '';
    if (modalSynopsis) modalSynopsis.textContent = activeBook.synopsis;

    if (modalExcerpt) {
      modalExcerpt.innerHTML = formatExcerptText(activeBook.excerpt);
    }

    if (modalStoreLinks) {
      modalStoreLinks.innerHTML = renderModalStoreButtons(activeBook.links);
    }

    // Show modal
    bookModal.classList.add('open');
    bookModal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';

    // Focus close button or first interactive element
    setTimeout(() => {
      if (bookModalCloseBtn) bookModalCloseBtn.focus();
    }, 50);
  }

  /**
   * Format excerpt markdown-like text into accessible HTML
   */
  function formatExcerptText(text) {
    if (!text) return '<p>Excerpt coming soon...</p>';

    const lines = text.split('\n\n');
    return lines.map(block => {
      const trimmed = block.trim();
      if (trimmed.startsWith('### ')) {
        return `<h4 class="excerpt-heading">${escapeHtml(trimmed.replace('### ', ''))}</h4>`;
      } else if (trimmed.startsWith('## ')) {
        return `<h3 class="excerpt-heading">${escapeHtml(trimmed.replace('## ', ''))}</h3>`;
      } else if (trimmed.length > 0) {
        return `<p class="excerpt-paragraph">${escapeHtml(trimmed)}</p>`;
      }
      return '';
    }).join('');
  }

  /**
   * Render store purchase buttons for modal
   */
  function renderModalStoreButtons(links) {
    if (!links || links.length === 0) {
      return `<p class="store-note">Ordering links will be available shortly on Lulu Bookstore.</p>`;
    }

    return `
      <div class="store-links-grid">
        ${links.map(link => {
          const lower = (link.store + ' ' + (link.badge || '')).toLowerCase();
          const isLulu = lower.includes('lulu');
          const isAudible = lower.includes('audible') || lower.includes('audiobook');
          const isAmazon = lower.includes('amazon');

          let btnClass = 'store-btn-secondary';
          if (isLulu) btnClass = 'store-btn-lulu';
          else if (isAudible) btnClass = 'store-btn-audible';
          else if (isAmazon) btnClass = 'store-btn-amazon';

          return `
            <a href="${escapeHtml(link.url)}" 
               target="_blank" 
               rel="noopener noreferrer" 
               class="store-btn ${btnClass}">
              <div class="store-btn-content">
                <span class="store-name">${escapeHtml(link.store)}</span>
                ${link.badge ? `<span class="store-badge">${escapeHtml(link.badge)}</span>` : ''}
              </div>
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">
                <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"></path>
                <polyline points="15 3 21 3 21 9"></polyline>
                <line x1="10" y1="14" x2="21" y2="3"></line>
              </svg>
            </a>
          `;
        }).join('')}
      </div>
      <p class="store-disclaimer">
        * Purchasing directly through <strong>Lulu.com</strong> provides maximum author support with official print-on-demand fulfillment.
      </p>
    `;
  }

  /**
   * Close the book modal
   */
  function closeBookModal() {
    if (!bookModal) return;

    bookModal.classList.remove('open');
    bookModal.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';

    if (lastFocusedElement) {
      lastFocusedElement.focus();
    }
  }

  /**
   * Modal accessibility & keyboard events
   */
  function setupModalEvents() {
    if (!bookModal) return;

    if (bookModalCloseBtn) {
      bookModalCloseBtn.addEventListener('click', closeBookModal);
    }

    if (bookModalBackdrop) {
      bookModalBackdrop.addEventListener('click', closeBookModal);
    }

    document.addEventListener('keydown', (e) => {
      if (!bookModal.classList.contains('open')) return;

      if (e.key === 'Escape') {
        closeBookModal();
      } else if (e.key === 'Tab') {
        trapModalFocus(e);
      }
    });
  }

  function trapModalFocus(event) {
    const focusable = Array.from(bookModal.querySelectorAll('a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])'));
    if (focusable.length === 0) return;

    const first = focusable[0];
    const last = focusable[focusable.length - 1];
    if (event.shiftKey && (document.activeElement === first || !bookModal.contains(document.activeElement))) {
      event.preventDefault();
      last.focus();
    } else if (!event.shiftKey && (document.activeElement === last || !bookModal.contains(document.activeElement))) {
      event.preventDefault();
      first.focus();
    }
  }

  /**
   * HTML escape helper
   */
  function escapeHtml(str) {
    if (!str) return '';
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#039;');
  }

  // Auto-init on DOM ready
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => {
      void initBooks();
    });
  } else {
    void initBooks();
  }

  // Export for main application module
  window.ThunderheadBooks = {
    init: initBooks,
    openModal: openBookModal,
    closeModal: closeBookModal
  };
})();
