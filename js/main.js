/* =============================================
   Event Management Website – Main JavaScript
   ============================================= */

'use strict';

/* ---- Sample Event Data ---- */
const EVENTS_DATA = [
  {
    id: 1,
    title: 'TechSummit 2025',
    category: 'Technology',
    date: '2025-06-15',
    time: '09:00 AM',
    endTime: '06:00 PM',
    location: 'Convention Center, Mumbai',
    venue: 'Hall A & B',
    price: 0,
    capacity: 500,
    registered: 342,
    description: 'Join industry leaders and innovators at TechSummit 2025 — a full-day conference exploring the latest trends in AI, cloud computing, cybersecurity, and software engineering. Network with 500+ professionals.',
    image: null,
    gradient: 'linear-gradient(135deg, #1e1b4b, #4f46e5)',
    tags: ['AI', 'Cloud', 'Security', 'Networking'],
    organizer: 'Vishal Jadoun',
    schedule: [
      { time: '09:00 AM', title: 'Registration & Welcome Coffee', speaker: '' },
      { time: '10:00 AM', title: 'Keynote: Future of AI', speaker: 'Dr. Priya Sharma' },
      { time: '11:30 AM', title: 'Workshop: Cloud Architecture', speaker: 'Raj Mehta' },
      { time: '01:00 PM', title: 'Lunch Break', speaker: '' },
      { time: '02:00 PM', title: 'Panel: Cybersecurity in 2025', speaker: 'Multiple Speakers' },
      { time: '04:00 PM', title: 'Networking Session', speaker: '' },
      { time: '05:30 PM', title: 'Closing Ceremony', speaker: '' },
    ],
  },
  {
    id: 2,
    title: 'Design Thinking Workshop',
    category: 'Workshop',
    date: '2025-06-22',
    time: '10:00 AM',
    endTime: '04:00 PM',
    location: 'Innovation Hub, Pune',
    venue: 'Room 3B',
    price: 499,
    capacity: 60,
    registered: 48,
    description: 'A hands-on workshop that introduces you to the five stages of Design Thinking — Empathize, Define, Ideate, Prototype, and Test. Perfect for product managers, designers, and entrepreneurs.',
    image: null,
    gradient: 'linear-gradient(135deg, #7c3aed, #a855f7)',
    tags: ['Design', 'Product', 'UX', 'Innovation'],
    organizer: 'Yuvraj Singh',
    schedule: [
      { time: '10:00 AM', title: 'Introduction to Design Thinking', speaker: 'Yuvraj Singh' },
      { time: '11:00 AM', title: 'Empathize & Define Stage', speaker: '' },
      { time: '12:30 PM', title: 'Lunch Break', speaker: '' },
      { time: '01:30 PM', title: 'Ideate & Prototype', speaker: '' },
      { time: '03:00 PM', title: 'Testing & Feedback', speaker: '' },
      { time: '03:45 PM', title: 'Wrap-up & Q&A', speaker: '' },
    ],
  },
  {
    id: 3,
    title: 'Annual Cultural Fest',
    category: 'Cultural',
    date: '2025-07-04',
    time: '11:00 AM',
    endTime: '10:00 PM',
    location: 'University Campus, Nagpur',
    venue: 'Main Ground',
    price: 0,
    capacity: 2000,
    registered: 1654,
    description: 'Celebrate culture, music, dance, art, and food at our Annual Cultural Fest. Featuring performances, competitions, art exhibitions, and a diverse food court representing cultures from across India.',
    image: null,
    gradient: 'linear-gradient(135deg, #b45309, #f59e0b)',
    tags: ['Music', 'Dance', 'Art', 'Food'],
    organizer: 'Aditya Verma',
    schedule: [
      { time: '11:00 AM', title: 'Opening Ceremony', speaker: '' },
      { time: '12:00 PM', title: 'Classical Dance Performances', speaker: '' },
      { time: '02:00 PM', title: 'Art Exhibition Open', speaker: '' },
      { time: '04:00 PM', title: 'Band Performances', speaker: '' },
      { time: '07:00 PM', title: 'Main Stage: Live Concert', speaker: '' },
      { time: '09:30 PM', title: 'Closing Fireworks', speaker: '' },
    ],
  },
  {
    id: 4,
    title: 'Startup Pitch Competition',
    category: 'Business',
    date: '2025-07-12',
    time: '09:30 AM',
    endTime: '05:00 PM',
    location: 'Business School Auditorium, Delhi',
    venue: 'Main Auditorium',
    price: 199,
    capacity: 150,
    registered: 87,
    description: 'Present your startup idea to a panel of seasoned investors and entrepreneurs. Top 3 teams win cash prizes and mentorship opportunities. Open to all early-stage startups.',
    image: null,
    gradient: 'linear-gradient(135deg, #065f46, #10b981)',
    tags: ['Startups', 'Pitch', 'Investment', 'Entrepreneurship'],
    organizer: 'Vishal Jadoun',
    schedule: [
      { time: '09:30 AM', title: 'Registration & Briefing', speaker: '' },
      { time: '10:00 AM', title: 'Pitch Round 1 (10 teams)', speaker: '' },
      { time: '12:30 PM', title: 'Lunch + Networking', speaker: '' },
      { time: '01:30 PM', title: 'Pitch Round 2 (Top 5)', speaker: '' },
      { time: '03:30 PM', title: 'Mentor Q&A Session', speaker: 'Panel of Investors' },
      { time: '04:30 PM', title: 'Awards Ceremony', speaker: '' },
    ],
  },
  {
    id: 5,
    title: 'Yoga & Wellness Retreat',
    category: 'Wellness',
    date: '2025-07-20',
    time: '06:00 AM',
    endTime: '01:00 PM',
    location: 'Riverside Garden, Nashik',
    venue: 'Open Garden',
    price: 299,
    capacity: 80,
    registered: 31,
    description: 'Reconnect with yourself through a morning of guided yoga, meditation, and wellness talks. Includes nutritious breakfast and take-home wellness kit. All skill levels welcome.',
    image: null,
    gradient: 'linear-gradient(135deg, #0369a1, #06b6d4)',
    tags: ['Yoga', 'Meditation', 'Health', 'Wellness'],
    organizer: 'Aditya Verma',
    schedule: [
      { time: '06:00 AM', title: 'Morning Meditation', speaker: 'Aditya Verma' },
      { time: '07:00 AM', title: 'Yoga Flow Session', speaker: '' },
      { time: '08:30 AM', title: 'Healthy Breakfast', speaker: '' },
      { time: '09:30 AM', title: 'Wellness Workshop', speaker: 'Dr. Neha Kulkarni' },
      { time: '11:30 AM', title: 'Q&A & Relaxation', speaker: '' },
      { time: '12:30 PM', title: 'Closing & Kit Distribution', speaker: '' },
    ],
  },
  {
    id: 6,
    title: 'Photography Masterclass',
    category: 'Workshop',
    date: '2025-08-02',
    time: '10:00 AM',
    endTime: '05:00 PM',
    location: 'Art Centre, Ahmedabad',
    venue: 'Studio 1',
    price: 799,
    capacity: 25,
    registered: 19,
    description: 'Learn professional photography techniques from award-winning photographer Arjun Nair. Covers composition, lighting, post-processing, and portrait photography. Bring your DSLR or mirrorless camera.',
    image: null,
    gradient: 'linear-gradient(135deg, #9f1239, #e11d48)',
    tags: ['Photography', 'Art', 'Creative', 'Masterclass'],
    organizer: 'Yuvraj Singh',
    schedule: [
      { time: '10:00 AM', title: 'Camera Fundamentals', speaker: 'Arjun Nair' },
      { time: '11:30 AM', title: 'Composition Techniques', speaker: '' },
      { time: '01:00 PM', title: 'Lunch Break', speaker: '' },
      { time: '02:00 PM', title: 'Lighting & Studio Setup', speaker: '' },
      { time: '03:30 PM', title: 'Portrait Photography Shoot', speaker: '' },
      { time: '04:30 PM', title: 'Post-Processing Demo', speaker: '' },
    ],
  },
];

/* ---- Helpers ---- */
function formatDate(dateStr) {
  const d = new Date(dateStr);
  return d.toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric' });
}

function daysUntil(dateStr) {
  const diff = new Date(dateStr) - new Date();
  return Math.ceil(diff / (1000 * 60 * 60 * 24));
}

function spotsLeft(event) {
  return event.capacity - event.registered;
}

function spotsPercent(event) {
  return Math.min(100, Math.round((event.registered / event.capacity) * 100));
}

function categoryColor(category) {
  const map = {
    Technology: '#4f46e5',
    Workshop:   '#7c3aed',
    Cultural:   '#b45309',
    Business:   '#065f46',
    Wellness:   '#0369a1',
  };
  return map[category] || '#6366f1';
}

function categoryBadgeClass(category) {
  const map = {
    Technology: 'badge--primary',
    Workshop:   'badge--primary',
    Cultural:   'badge--warning',
    Business:   'badge--success',
    Wellness:   'badge--info',
  };
  return map[category] || 'badge--primary';
}

/* ---- SVG Icons ---- */
const Icons = {
  calendar: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4" width="18" height="18" rx="2" ry="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/></svg>`,
  clock:    `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>`,
  map:      `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/></svg>`,
  users:    `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>`,
  arrowUp:  `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><polyline points="18 15 12 9 6 15"/></svg>`,
  search:   `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>`,
  check:    `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"/></svg>`,
  close:    `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>`,
  menu:     `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><line x1="3" y1="6" x2="21" y2="6"/><line x1="3" y1="12" x2="21" y2="12"/><line x1="3" y1="18" x2="21" y2="18"/></svg>`,
  tag:      `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20.59 13.41l-7.17 7.17a2 2 0 0 1-2.83 0L2 12V2h10l8.59 8.59a2 2 0 0 1 0 2.82z"/><line x1="7" y1="7" x2="7.01" y2="7"/></svg>`,
  star:     `<svg viewBox="0 0 24 24" fill="currentColor" stroke="none"><path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/></svg>`,
};

/* ---- Navbar ---- */
function initNavbar() {
  const navbar = document.querySelector('.navbar');
  if (!navbar) return;

  // Scroll shadow
  window.addEventListener('scroll', () => {
    navbar.classList.toggle('scrolled', window.scrollY > 10);
  }, { passive: true });

  // Mobile toggle
  const toggle = navbar.querySelector('.navbar__toggle');
  const nav    = navbar.querySelector('.navbar__nav');
  if (toggle && nav) {
    toggle.addEventListener('click', () => {
      const isOpen = nav.classList.toggle('open');
      toggle.setAttribute('aria-expanded', isOpen);
      toggle.innerHTML = isOpen ? Icons.close : Icons.menu;
    });
    document.addEventListener('click', (e) => {
      if (!navbar.contains(e.target)) nav.classList.remove('open');
    });
  }

  // Active link
  const currentPage = location.pathname.split('/').pop() || 'index.html';
  navbar.querySelectorAll('.navbar__nav a').forEach(a => {
    if (a.getAttribute('href') === currentPage) a.classList.add('active');
  });
}

/* ---- Back to Top ---- */
function initBackToTop() {
  const btn = document.querySelector('.back-to-top');
  if (!btn) return;
  btn.innerHTML = Icons.arrowUp;
  window.addEventListener('scroll', () => {
    btn.classList.toggle('visible', window.scrollY > 400);
  }, { passive: true });
  btn.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
}

/* ---- Counter Animation ---- */
function animateCounter(el, target, duration = 1600) {
  let start = 0;
  const step = (timestamp) => {
    if (!start) start = timestamp;
    const progress = Math.min((timestamp - start) / duration, 1);
    const eased = 1 - Math.pow(1 - progress, 3);
    el.textContent = Math.floor(eased * target).toLocaleString('en-IN') + (el.dataset.suffix || '');
    if (progress < 1) requestAnimationFrame(step);
  };
  requestAnimationFrame(step);
}

function initCounters() {
  const counters = document.querySelectorAll('[data-counter]');
  if (!counters.length) return;
  const obs = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        animateCounter(entry.target, parseInt(entry.target.dataset.counter, 10));
        obs.unobserve(entry.target);
      }
    });
  }, { threshold: 0.5 });
  counters.forEach(el => obs.observe(el));
}

/* ---- Toast ---- */
function showToast(message, type = 'info', duration = 4000) {
  let container = document.querySelector('.toast-container');
  if (!container) {
    container = document.createElement('div');
    container.className = 'toast-container';
    document.body.appendChild(container);
  }
  const icon = type === 'success' ? Icons.check : type === 'error' ? Icons.close : Icons.check;
  const toast = document.createElement('div');
  toast.className = `toast toast--${type}`;
  toast.innerHTML = `${icon} <span>${message}</span>`;
  container.appendChild(toast);
  setTimeout(() => {
    toast.style.animation = 'none';
    toast.style.opacity = '0';
    toast.style.transform = 'translateX(100%)';
    toast.style.transition = 'all .3s ease';
    setTimeout(() => toast.remove(), 300);
  }, duration);
}

/* ---- Event Card Builder ---- */
function buildEventCard(event) {
  const days  = daysUntil(event.date);
  const spots = spotsLeft(event);
  const priceLabel = event.price === 0 ? '<span class="event-card__price event-card__price--free">Free</span>' : `<span class="event-card__price">₹${event.price.toLocaleString('en-IN')}</span>`;
  const urgencyBadge = spots <= 10 && spots > 0
    ? `<span class="badge badge--danger">Only ${spots} left</span>`
    : spots === 0
    ? `<span class="badge badge--danger">Sold Out</span>`
    : days <= 7
    ? `<span class="badge badge--warning">In ${days} days</span>`
    : '';

  return `
    <article class="event-card" data-id="${event.id}" data-category="${event.category}">
      <div class="event-card__banner">
        <div class="event-card__banner-bg" style="background:${event.gradient};"></div>
        <div class="event-card__banner-overlay"></div>
        <span class="event-card__category">${event.category}</span>
      </div>
      <div class="event-card__body">
        <h3 class="event-card__title">${event.title}</h3>
        <p class="event-card__desc">${event.description}</p>
        <div class="event-card__meta">
          <div class="event-card__meta-item">${Icons.calendar}<span>${formatDate(event.date)}</span></div>
          <div class="event-card__meta-item">${Icons.clock}<span>${event.time} – ${event.endTime}</span></div>
          <div class="event-card__meta-item">${Icons.map}<span>${event.location}</span></div>
          <div class="event-card__meta-item">${Icons.users}<span>${event.registered} / ${event.capacity} registered</span></div>
        </div>
        <div class="event-card__footer">
          ${priceLabel}
          <div style="display:flex;gap:.5rem;align-items:center;">
            ${urgencyBadge}
            <a href="event-details.html?id=${event.id}" class="btn btn--primary btn--sm">Details</a>
          </div>
        </div>
      </div>
    </article>`;
}

/* ---- Homepage: Featured Events ---- */
function initFeaturedEvents() {
  const grid = document.getElementById('featured-events-grid');
  if (!grid) return;
  const featured = EVENTS_DATA.slice(0, 3);
  grid.innerHTML = featured.map(buildEventCard).join('');
}

/* ---- Events Page ---- */
let currentFilter = 'All';
let currentSearch = '';
let currentSort   = 'date-asc';

function filteredEvents() {
  let list = [...EVENTS_DATA];
  if (currentFilter !== 'All') list = list.filter(e => e.category === currentFilter);
  if (currentSearch) {
    const q = currentSearch.toLowerCase();
    list = list.filter(e =>
      e.title.toLowerCase().includes(q) ||
      e.description.toLowerCase().includes(q) ||
      e.location.toLowerCase().includes(q) ||
      e.tags.some(t => t.toLowerCase().includes(q))
    );
  }
  list.sort((a, b) => {
    if (currentSort === 'date-asc')   return new Date(a.date) - new Date(b.date);
    if (currentSort === 'date-desc')  return new Date(b.date) - new Date(a.date);
    if (currentSort === 'price-asc')  return a.price - b.price;
    if (currentSort === 'price-desc') return b.price - a.price;
    return 0;
  });
  return list;
}

function renderEventsGrid() {
  const grid = document.getElementById('events-grid');
  const count = document.getElementById('events-count');
  if (!grid) return;

  const list = filteredEvents();
  if (count) count.textContent = `${list.length} event${list.length !== 1 ? 's' : ''} found`;

  if (list.length === 0) {
    grid.innerHTML = `
      <div class="empty-state" style="grid-column:1/-1">
        <div class="empty-state__icon">🔍</div>
        <div class="empty-state__title">No events found</div>
        <div class="empty-state__desc">Try adjusting your search or filters.</div>
      </div>`;
    return;
  }
  grid.innerHTML = list.map(buildEventCard).join('');
}

function initEventsPage() {
  if (!document.getElementById('events-grid')) return;

  // Filter tags
  document.querySelectorAll('.filter-tag').forEach(tag => {
    tag.addEventListener('click', () => {
      document.querySelectorAll('.filter-tag').forEach(t => t.classList.remove('active'));
      tag.classList.add('active');
      currentFilter = tag.dataset.filter;
      renderEventsGrid();
    });
  });

  // Search input
  const searchInput = document.getElementById('search-input');
  if (searchInput) {
    searchInput.addEventListener('input', (e) => {
      currentSearch = e.target.value.trim();
      renderEventsGrid();
    });
  }

  // Sort select
  const sortSelect = document.getElementById('sort-select');
  if (sortSelect) {
    sortSelect.addEventListener('change', (e) => {
      currentSort = e.target.value;
      renderEventsGrid();
    });
  }

  renderEventsGrid();
}

/* ---- Event Details Page ---- */
function initEventDetail() {
  const container = document.getElementById('event-detail-container');
  if (!container) return;

  const params = new URLSearchParams(location.search);
  const id = parseInt(params.get('id'), 10);
  const event = EVENTS_DATA.find(e => e.id === id);

  if (!event) {
    container.innerHTML = `
      <div class="empty-state">
        <div class="empty-state__icon">😕</div>
        <div class="empty-state__title">Event not found</div>
        <div class="empty-state__desc"><a href="events.html">Browse all events</a></div>
      </div>`;
    return;
  }

  // Update page title
  document.title = `${event.title} – EventHub`;

  const spots   = spotsLeft(event);
  const pct     = spotsPercent(event);
  const isSoldOut = spots === 0;
  const priceLabel = event.price === 0 ? '<span style="color:var(--success)">Free</span>' : `₹${event.price.toLocaleString('en-IN')}`;

  const scheduleHtml = event.schedule.map(s => `
    <div class="schedule-item">
      <div class="schedule-item__time">${s.time}</div>
      <div>
        <div class="schedule-item__title">${s.title}</div>
        ${s.speaker ? `<div class="schedule-item__speaker">${s.speaker}</div>` : ''}
      </div>
    </div>`).join('');

  const tagsHtml = event.tags.map(t => `<span class="badge badge--primary">${t}</span>`).join('');

  container.innerHTML = `
    <div class="event-detail__grid">
      <div class="event-detail__content">
        <div class="event-detail__banner">
          <div style="width:100%;height:100%;background:${event.gradient};border-radius:var(--radius-lg);display:flex;align-items:center;justify-content:center;">
            <div style="text-align:center;color:rgba(255,255,255,.4);font-size:5rem;">🎉</div>
          </div>
        </div>

        <div style="display:flex;gap:.5rem;flex-wrap:wrap;margin-bottom:1rem;">
          <span class="badge ${categoryBadgeClass(event.category)}">${event.category}</span>
          ${tagsHtml}
        </div>

        <h1>${event.title}</h1>

        <div class="event-detail__meta-list">
          <div class="event-detail__meta-item">${Icons.calendar}<div><span>Date</span><strong>${formatDate(event.date)}</strong></div></div>
          <div class="event-detail__meta-item">${Icons.clock}<div><span>Time</span><strong>${event.time} – ${event.endTime}</strong></div></div>
          <div class="event-detail__meta-item">${Icons.map}<div><span>Location</span><strong>${event.location}</strong></div></div>
          <div class="event-detail__meta-item">${Icons.users}<div><span>Organizer</span><strong>${event.organizer}</strong></div></div>
        </div>

        <div class="event-detail__section">
          <h2>About This Event</h2>
          <p>${event.description}</p>
        </div>

        <div class="event-detail__section">
          <h2>Schedule</h2>
          <div class="schedule-list">${scheduleHtml}</div>
        </div>
      </div>

      <aside>
        <div class="reg-card">
          <div class="reg-card__price ${event.price === 0 ? 'reg-card__price--free' : ''}">${priceLabel}</div>
          <p style="color:var(--text-muted);font-size:.82rem;margin-bottom:.25rem;">${event.price > 0 ? 'per person' : 'entry'}</p>
          <hr class="reg-card__divider">
          <div class="reg-card__info">
            <div class="reg-card__info-item"><span>Date</span><span>${formatDate(event.date)}</span></div>
            <div class="reg-card__info-item"><span>Time</span><span>${event.time}</span></div>
            <div class="reg-card__info-item"><span>Venue</span><span>${event.venue}</span></div>
            <div class="reg-card__info-item"><span>Capacity</span><span>${event.capacity} seats</span></div>
          </div>
          <div class="reg-card__spots-bar">
            <label><span>${event.registered} registered</span><span>${spots} spots left</span></label>
            <div class="progress-bar"><div class="progress-bar__fill" style="width:${pct}%"></div></div>
          </div>
          ${isSoldOut
            ? `<button class="btn btn--ghost btn--full" disabled>Sold Out</button>`
            : `<a href="register.html?id=${event.id}" class="btn btn--primary btn--full btn--lg">Register Now</a>`
          }
          <p style="font-size:.75rem;color:var(--text-muted);text-align:center;margin-top:.75rem;">
            ${isSoldOut ? 'This event is fully booked.' : `Only ${spots} spots remaining!`}
          </p>
        </div>
      </aside>
    </div>`;
}

/* ---- Registration Form ---- */
function initRegisterForm() {
  const form = document.getElementById('register-form');
  if (!form) return;

  // Pre-fill event info from URL param
  const params = new URLSearchParams(location.search);
  const id = parseInt(params.get('id'), 10);
  const event = id ? EVENTS_DATA.find(e => e.id === id) : null;

  if (event) {
    const eventSelect = form.querySelector('#event-select');
    if (eventSelect) {
      eventSelect.value = String(event.id);
    }
    const summaryEl = document.getElementById('event-summary');
    if (summaryEl) {
      summaryEl.innerHTML = `
        <div class="alert alert--info">
          ${Icons.check}
          <div>
            <strong>${event.title}</strong><br>
            <span style="font-size:.85rem">${formatDate(event.date)} • ${event.time} • ${event.location}</span>
          </div>
        </div>`;
    }
  }

  // Client-side validation
  function validateField(input) {
    const group = input.closest('.form-group');
    if (!group) return true;
    const errorEl = group.querySelector('.form-error');
    const isValid = input.checkValidity();
    input.classList.toggle('error', !isValid);
    if (errorEl) errorEl.classList.toggle('visible', !isValid);
    return isValid;
  }

  form.querySelectorAll('input, select, textarea').forEach(el => {
    el.addEventListener('blur', () => validateField(el));
    el.addEventListener('input', () => {
      if (el.classList.contains('error')) validateField(el);
    });
  });

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    let valid = true;
    form.querySelectorAll('[required]').forEach(el => { if (!validateField(el)) valid = false; });
    if (!valid) {
      showToast('Please fill in all required fields.', 'error');
      return;
    }

    const submitBtn = form.querySelector('[type="submit"]');
    submitBtn.disabled = true;
    submitBtn.textContent = 'Submitting…';

    // Simulate API call
    setTimeout(() => {
      const confirmation = document.getElementById('reg-confirmation');
      if (confirmation) {
        form.style.display = 'none';
        confirmation.style.display = 'block';
        const eventName = event ? event.title : 'the event';
        confirmation.querySelector('.confirmation-event').textContent = eventName;
        const name = form.querySelector('#first-name')?.value || '';
        confirmation.querySelector('.confirmation-name').textContent = name;
      } else {
        showToast('Registration successful! Check your email for confirmation.', 'success');
        form.reset();
        submitBtn.disabled = false;
        submitBtn.textContent = 'Register';
      }
    }, 1200);
  });
}

/* ---- Create Event Form ---- */
function initCreateEventForm() {
  const form = document.getElementById('create-event-form');
  if (!form) return;

  function validateField(input) {
    const group = input.closest('.form-group');
    if (!group) return true;
    const errorEl = group.querySelector('.form-error');
    const isValid = input.checkValidity();
    input.classList.toggle('error', !isValid);
    if (errorEl) errorEl.classList.toggle('visible', !isValid);
    return isValid;
  }

  form.querySelectorAll('input, select, textarea').forEach(el => {
    el.addEventListener('blur', () => validateField(el));
    el.addEventListener('input', () => {
      if (el.classList.contains('error')) validateField(el);
    });
  });

  // Preview title live
  const titleInput = form.querySelector('#event-title');
  const previewTitle = document.getElementById('preview-title');
  if (titleInput && previewTitle) {
    titleInput.addEventListener('input', () => {
      previewTitle.textContent = titleInput.value || 'Your Event Title';
    });
  }

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    let valid = true;
    form.querySelectorAll('[required]').forEach(el => { if (!validateField(el)) valid = false; });
    if (!valid) {
      showToast('Please complete all required fields.', 'error');
      return;
    }
    const btn = form.querySelector('[type="submit"]');
    btn.disabled = true;
    btn.textContent = 'Publishing…';
    setTimeout(() => {
      showToast('Event created successfully! It is now live.', 'success');
      btn.disabled = false;
      btn.textContent = 'Publish Event';
      form.reset();
      if (previewTitle) previewTitle.textContent = 'Your Event Title';
    }, 1400);
  });
}

/* ---- Populate Event Select ---- */
function populateEventSelects() {
  document.querySelectorAll('.events-select').forEach(sel => {
    EVENTS_DATA.forEach(ev => {
      const opt = document.createElement('option');
      opt.value = ev.id;
      opt.textContent = `${ev.title} – ${formatDate(ev.date)}`;
      sel.appendChild(opt);
    });
  });
}

/* ---- Animate on Scroll ---- */
function initScrollReveal() {
  const els = document.querySelectorAll('.event-card, .step-card, .feature-card, .team-card, .hero-card');
  if (!els.length) return;
  const obs = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.style.opacity = '1';
        entry.target.style.transform = 'translateY(0)';
        obs.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1, rootMargin: '0px 0px -40px 0px' });

  els.forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(20px)';
    el.style.transition = 'opacity .5s ease, transform .5s ease';
    obs.observe(el);
  });
}

/* ---- Init ---- */
document.addEventListener('DOMContentLoaded', () => {
  initNavbar();
  initBackToTop();
  initCounters();
  initScrollReveal();
  populateEventSelects();
  initFeaturedEvents();
  initEventsPage();
  initEventDetail();
  initRegisterForm();
  initCreateEventForm();
});
