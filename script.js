/*
  CodeVimarsh interactions
  - Mobile navigation toggle
  - Smooth scrolling for in-page links
  - IntersectionObserver-driven reveal animations
  - Dynamic render for Upcoming Events (with placeholder when empty)
  - Team grid render with initials-based avatars
*/

// UTIL: clamp helper (not strictly necessary but useful for future tweaks)
const clamp = (n, min, max) => Math.max(min, Math.min(max, n));

// Year
document.getElementById('year').textContent = new Date().getFullYear();

// Mobile menu toggle
(function mobileMenu() {
  const btn = document.querySelector('.hamburger');
  const menu = document.getElementById('mobile-menu');
  if (!btn || !menu) return;
  btn.addEventListener('click', () => {
    const open = btn.getAttribute('aria-expanded') === 'true';
    btn.setAttribute('aria-expanded', String(!open));
    menu.classList.toggle('open', !open);
  });

  // Close on link click
  menu.querySelectorAll('a').forEach(a => {
    a.addEventListener('click', () => {
      btn.setAttribute('aria-expanded', 'false');
      menu.classList.remove('open');
    });
  });
})();

// Smooth scroll enhancement (native CSS scroll-behavior is set; this offsets if needed)
(function smoothScroll() {
  const links = document.querySelectorAll('a[href^="#"]');
  links.forEach(link => {
    link.addEventListener('click', (e) => {
      const targetId = link.getAttribute('href');
      if (!targetId || targetId === '#' || targetId.length === 1) return;
      const el = document.querySelector(targetId);
      if (el) {
        e.preventDefault();
        el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  });
})();

// Reveal on scroll
(function revealOnScroll() {
  const items = document.querySelectorAll('.reveal');
  if (!('IntersectionObserver' in window) || items.length === 0) {
    items.forEach(el => el.classList.add('visible'));
    return;
  }
  const io = new IntersectionObserver((entries, obs) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        obs.unobserve(entry.target);
      }
    });
  }, { root: null, rootMargin: '0px 0px -10% 0px', threshold: 0.15 });
  items.forEach(el => io.observe(el));
})();

// Data models (replace with real data/backends later)
const eventsData = [
  // Example:
  // { date: 'Jan 12, 2026', mode: 'Online', title: 'Intro to Algorithms', desc: 'A focused chat on problem-solving heuristics.' }
];

const teamData = [
  { name: 'Jay Prajapati', role: 'Secretary', photo: 'jay.png' },
  { name: 'Krupal Patel', role: 'President', photo: 'krupal patel.png' },
  { name: 'Mihir Bhavsar', role: 'Graphic Designer', photo: 'Mihir Bhavsar.png' },
  { name: 'Shivam Parmar', role: 'Committee Member', photo: 'Shivam.png' },
  { name: 'Yash Solanki', role: 'Committee Member', photo: 'yash.png' },
];

// Helpers
function initialsFromName(name) {
  if (!name) return '?';
  const parts = name.trim().split(/\s+/);
  const first = parts[0]?.[0] || '';
  const last = parts.length > 1 ? parts[parts.length - 1][0] : '';
  return (first + last).toUpperCase();
}

// Render Events
(function renderEvents() {
  const wrap = document.getElementById('events-grid');
  if (!wrap) return;

  // If static cards exist in HTML (image-based posters), do not render or override
  if (wrap.children.length > 0) return;

  if (!Array.isArray(eventsData) || eventsData.length === 0) {
    // Respect static layout: don't inject placeholder that would overwrite design
    return;
  }

  const frag = document.createDocumentFragment();
  eventsData.forEach(ev => {
    const card = document.createElement('article');
    card.className = 'card';
    card.innerHTML = `
      <div class="card__meta">
        <span class="badge badge--accent">${ev.date || 'TBA'}</span>
        <span class="badge">${ev.mode || 'TBA'}</span>
      </div>
      <h3 class="card__title">${ev.title || 'Untitled Event'}</h3>
      <p class="card__desc">${ev.desc || ''}</p>
    `;
    frag.appendChild(card);
  });
  wrap.appendChild(frag);
})();

// Render Team
(function renderTeam() {
  const wrap = document.getElementById('team-grid');
  if (!wrap) return;

  const frag = document.createDocumentFragment();
  teamData.forEach((member, idx) => {
    const el = document.createElement('article');
    el.className = 'member';
    el.innerHTML = `
      <div class="member__photo-wrapper">
        <img class="member__photo" src="${member.photo}" alt="${member.name}" />
      </div>
      <h3 class="member__name">${member.name}</h3>
      <p class="member__role">${member.role}</p>
    `;
    frag.appendChild(el);
    if (idx === 2) {
      const subheading = document.createElement('div');
      subheading.className = 'team__subheading';
      subheading.textContent = 'Committee Member';
      frag.appendChild(subheading);
    }
  });
  wrap.appendChild(frag);
})();
