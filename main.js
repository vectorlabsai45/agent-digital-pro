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

// ── Formulario de contacto → WhatsApp
const WA_NUMBER = '59896285106';

const contactForm = document.getElementById('contactForm');
if (contactForm) {
  contactForm.addEventListener('submit', (e) => {
    e.preventDefault();

    const data     = new FormData(contactForm);
    const nombre   = data.get('nombre')   || '';
    const email    = data.get('email')    || '';
    const servicio = data.get('servicio') || 'No especificado';
    const mensaje  = data.get('mensaje')  || '';

    const texto = encodeURIComponent(
      `Hola, me contacto desde agentdigitalpro.com\n\n` +
      `*Nombre:* ${nombre}\n` +
      `*Email:* ${email}\n` +
      `*Servicio:* ${servicio}\n` +
      `*Mensaje:* ${mensaje}`
    );

    window.open(`https://wa.me/${WA_NUMBER}?text=${texto}`, '_blank');
    document.getElementById('formSuccess').style.display = 'block';
    contactForm.reset();
  });
}
