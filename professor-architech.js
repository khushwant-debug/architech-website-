// professor-architech.js

// Toggle side nav (for mobile)
document.getElementById('hamburger').addEventListener('click', () => {
  document.getElementById('sidenav').classList.toggle('open');
});

// Scroll-based fade-in effect
const fadeInElements = document.querySelectorAll('.fade-in-up');
const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
    }
  });
}, {
  threshold: 0.1
});

fadeInElements.forEach(el => observer.observe(el));

// Smooth scroll behavior for nav links
document.querySelectorAll('nav ul li a').forEach(link => {
  link.addEventListener('click', function(e) {
    e.preventDefault();
    const targetId = this.getAttribute('href').slice(1);
    const targetEl = document.getElementById(targetId);
    if (targetEl) {
      window.scrollTo({
        top: targetEl.offsetTop - 60,
        behavior: 'smooth'
      });
    }
  });
});

// Highlight nav link on scroll
const sections = document.querySelectorAll('section');
window.addEventListener('scroll', () => {
  let scrollY = window.pageYOffset;
  sections.forEach(sec => {
    const sectionTop = sec.offsetTop - 80;
    const sectionHeight = sec.offsetHeight;
    const sectionId = sec.getAttribute('id');

    if (scrollY >= sectionTop && scrollY < sectionTop + sectionHeight) {
      document.querySelectorAll('nav ul li a').forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === `#${sectionId}`) {
          link.classList.add('active');
        }
      });
    }
  });
});

// Dark mode toggle
const darkToggle = document.createElement('div');
darkToggle.classList.add('dark-toggle');
darkToggle.innerHTML = '<i class="fas fa-moon"></i>';
document.body.appendChild(darkToggle);

darkToggle.onclick = () => {
  document.body.classList.toggle('dark');
  localStorage.setItem('theme', document.body.classList.contains('dark') ? 'dark' : 'light');
}

window.addEventListener('DOMContentLoaded', () => {
  if (localStorage.getItem('theme') === 'dark') {
    document.body.classList.add('dark');
  }
});

// Redirect on service click
document.querySelectorAll('.service-card').forEach((card, index) => {
  card.addEventListener('click', () => {
    const servicePages = [
      'urban-masterplanning.html',
      'architectural-design.html',
      'luxury-interiors.html',
      'project-leadership.html'
    ];
    window.location.href = servicePages[index];
  });
});
