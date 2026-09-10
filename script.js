// Footer year
document.getElementById('year').textContent = new Date().getFullYear();

// Mobile nav toggle
const navToggle = document.getElementById('navToggle');
const mainNav = document.getElementById('mainNav');
navToggle.addEventListener('click', () => {
  const open = mainNav.classList.toggle('open');
  navToggle.setAttribute('aria-expanded', open);
});
// EmailJS initialization
emailjs.init("TmHKmy-wqBAvTDIX5");

// Contact form — placeholder handling *FROMSPREE CODE *.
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
      emailjs.send("service_kf1k7sj","template_kvjki9f", {
      name: data.get('name'),
      email: data.get('email'),
      message: data.get('message')
});
      note.textContent = "Thanks — we'll get back to you soon.";
      form.reset();
    } else {
      note.textContent = "Something went wrong. Please try again or email us directly.";
    }
  } catch (error) {
    note.textContent = "Something went wrong. Please try again or email us directly.";
  }
});