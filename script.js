// Плавное появление секций при скролле
const sections = document.querySelectorAll('section');

sections.forEach(sec => sec.classList.add('hidden'));

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('show');
    }
  });
}, { threshold: 0.1 });

sections.forEach(sec => observer.observe(sec));