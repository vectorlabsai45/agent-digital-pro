// ── Mobile nav
const toggle = document.getElementById('navToggle');
const links  = document.getElementById('navLinks');
toggle.addEventListener('click', () => links.classList.toggle('open'));
links.querySelectorAll('a').forEach(a => a.addEventListener('click', () => links.classList.remove('open')));

// ── Main pricing tab toggle
document.querySelectorAll('.toggle-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('.toggle-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    const target = btn.dataset.target;
    document.querySelectorAll('.pricing-group').forEach(g => g.classList.remove('active'));
    document.getElementById('group-' + target).classList.add('active');
  });
});

// ── Sub-toggle mensual / anual
// Cada .sub-toggle-pill controla los .price-display dentro de su .pricing-group
document.querySelectorAll('.sub-toggle-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    const pill  = btn.closest('.sub-toggle-pill');
    const group = btn.closest('.pricing-group');

    pill.querySelectorAll('.sub-toggle-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');

    const period = btn.dataset.period;
    group.querySelectorAll('.price-display').forEach(d => d.classList.remove('active'));
    group.querySelectorAll('.price-' + period).forEach(d => d.classList.add('active'));
  });
});

// ── FAQ accordion
document.querySelectorAll('.faq-q').forEach(btn => {
  btn.addEventListener('click', () => {
    const item   = btn.closest('.faq-item');
    const isOpen = item.classList.contains('open');
    document.querySelectorAll('.faq-item').forEach(i => i.classList.remove('open'));
    if (!isOpen) item.classList.add('open');
  });
});

// ── Formulario de contacto (Netlify Forms)
const contactForm = document.getElementById('contactForm');
if (contactForm) {
  contactForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    const btn = document.getElementById('submitBtn');
    const originalHTML = btn.innerHTML;
    btn.disabled = true;
    btn.innerHTML = 'Enviando...';
    try {
      await fetch('/', {
        method: 'POST',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body: new URLSearchParams(new FormData(contactForm)).toString(),
      });
      document.getElementById('formSuccess').style.display = 'block';
      contactForm.reset();
    } catch {
      btn.disabled = false;
      btn.innerHTML = originalHTML;
    }
  });
}
