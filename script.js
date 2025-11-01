// Efek fade-in saat di-scroll
const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
    }
  });
}, { threshold: 0.15 });

// Pilih semua elemen yang mau dianimasikan
document.querySelectorAll('.fade-in').forEach(el => observer.observe(el));