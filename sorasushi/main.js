// ── MENU FILTER ──
function filterMenu(cat, btn) {
  document.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
  btn.classList.add('active');
  document.querySelectorAll('.menu-card').forEach(card => {
    card.style.display = (cat === 'all' || card.dataset.cat === cat) ? '' : 'none';
  });
}

// ── GALLERY LIGHTBOX ──
function openLightbox(el) {
  const inner = el.querySelector('.masonry-item-inner');
  const clone = inner.cloneNode(true);
  clone.style.cssText = 'width:min(80vw,600px);height:min(70vh,500px);border-radius:16px;background-size:cover;background-position:center;';
  const content = document.getElementById('lightboxContent');
  content.innerHTML = '';
  content.appendChild(clone);
  document.getElementById('lightbox').classList.add('open');
}

function closeLightbox() {
  document.getElementById('lightbox').classList.remove('open');
}

// ── MENU MODAL ──
function openMenuModal() {
  document.getElementById('menuModal').classList.add('open');
}

function closeMenuModal() {
  document.getElementById('menuModal').classList.remove('open');
}

// ── KEYBOARD CLOSE ──
document.addEventListener('keydown', e => {
  if (e.key === 'Escape') {
    closeLightbox();
    closeMenuModal();
  }
});

// ── SCROLL REVEAL ──
const observer = new IntersectionObserver(entries => {
  entries.forEach(e => {
    if (e.isIntersecting) {
      e.target.classList.add('visible');
      observer.unobserve(e.target);
    }
  });
}, { threshold: 0.12 });

document.querySelectorAll('.reveal').forEach(el => observer.observe(el));

// ── HIGHLIGHT TODAY'S HOURS ──
const dayNames = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
const today = dayNames[new Date().getDay()].slice(0, 3);
document.querySelectorAll('.hours-table tr').forEach(row => {
  const cell = row.querySelector('td');
  if (cell && cell.textContent.trim().startsWith(today)) {
    row.classList.add('today-row');
  }
});