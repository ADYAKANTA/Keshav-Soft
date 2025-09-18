// script.js - small UX behaviors

// Autoupdate year
document.getElementById('year')?.textContent = new Date().getFullYear();
document.getElementById('year2')?.textContent = new Date().getFullYear();
document.getElementById('year3')?.textContent = new Date().getFullYear();

// Smooth scroll for features btn
document.getElementById('scrollFeatures')?.addEventListener('click', (e) => {
    e.preventDefault();
    document.querySelector('#features')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
});

// Intersection observer for fade-in animations
const io = new IntersectionObserver((entries) => {
    entries.forEach(en => {
        if (en.isIntersecting) {
            en.target.classList.add('in-view');
            io.unobserve(en.target);
        }
    });
}, { threshold: 0.12 });

document.querySelectorAll('.fade-in-up').forEach(el => io.observe(el));

// Contact form validation & simulated send
const form = document.getElementById('contactForm');
if (form) {
    form.addEventListener('submit', (ev) => {
        ev.preventDefault();
        if (!form.checkValidity()) {
            form.classList.add('was-validated');
            return;
        }
        // simulate sending
        const alertBox = document.getElementById('formAlert');
        alertBox.classList.remove('d-none', 'alert-danger');
        alertBox.classList.add('alert', 'alert-success');
        alertBox.innerHTML = '<strong>Sent!</strong> Your message has been received — we will reply soon.';
        form.reset();
        form.classList.remove('was-validated');
    });
}
