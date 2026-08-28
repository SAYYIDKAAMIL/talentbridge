// Footer year
document.getElementById('year').textContent = new Date().getFullYear();

// Mobile nav toggle
const navToggle = document.getElementById('navToggle');
const mainNav = document.getElementById('mainNav');
navToggle.addEventListener('click', () => {
  const open = mainNav.classList.toggle('open');
  navToggle.setAttribute('aria-expanded', open);
});

// Contact form — placeholder handling.
const form = document.getElementById('contactForm');
const note = document.getElementById('formNote');

form.addEventListener('submit', async (e) => {
  e.preventDefault();
  note.textContent = "Sending...";
  const data = new FormData(form);
  try {
    const response = await fetch(form.action, {
      method: 'POST',
      body: data,
      headers: { 'Accept': 'application/json' }
    });
    if (response.ok) {
      note.textContent = "Thanks — we'll get back to you soon.";
      form.reset();
    } else {
      note.textContent = "Something went wrong. Please try again or email us directly.";
    }
  } catch (error) {
    note.textContent = "Something went wrong. Please try again or email us directly.";
  }
});