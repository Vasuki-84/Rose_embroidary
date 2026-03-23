// // ============ HSW EMBROIDERY — SHARED JS ============

// document.addEventListener('DOMContentLoaded', () => {

//   // ---- Sticky header shadow ----
//   const header = document.querySelector('.site-header');
//   if (header) {
//     window.addEventListener('scroll', () => {
//       header.classList.toggle('scrolled', window.scrollY > 20);
//     });
//   }

//   // ---- Mobile menu toggle ----
//   const toggle = document.querySelector('.menu-toggle');
//   const nav = document.querySelector('.main-nav');
//   if (toggle && nav) {
//     toggle.addEventListener('click', () => {
//       nav.classList.toggle('open');
//       toggle.classList.toggle('active');
//     });
//   }

//   // ---- Scroll to top ----
//   const scrollBtn = document.querySelector('.scroll-top');
//   if (scrollBtn) {
//     window.addEventListener('scroll', () => {
//       scrollBtn.classList.toggle('visible', window.scrollY > 400);
//     });
//     scrollBtn.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
//   }

//   // ---- Accordion ----
//   document.querySelectorAll('.accordion-header').forEach(header => {
//     header.addEventListener('click', () => {
//       const item = header.closest('.accordion-item');
//       const isOpen = item.classList.contains('open');
//       document.querySelectorAll('.accordion-item').forEach(i => i.classList.remove('open'));
//       if (!isOpen) item.classList.add('open');
//     });
//   });

//   // ---- Scroll-reveal (IntersectionObserver) ----
//   const revealEls = document.querySelectorAll('[data-reveal]');
//   if (revealEls.length) {
//     const io = new IntersectionObserver((entries) => {
//       entries.forEach(e => {
//         if (e.isIntersecting) {
//           e.target.classList.add('fade-up');
//           io.unobserve(e.target);
//         }
//       });
//     }, { threshold: 0.12 });
//     revealEls.forEach(el => io.observe(el));
//   }

//   // ---- Active nav link ----
//   const currentPage = window.location.pathname.split('/').pop() || 'index.html';
//   document.querySelectorAll('.nav-link').forEach(link => {
//     const href = link.getAttribute('href');
//     if (href === currentPage || (currentPage === '' && href === 'index.html')) {
//       link.classList.add('active');
//     }
//   });

//   // ---- Product image gallery (product pages) ----
//   const thumbs = document.querySelectorAll('.thumb-img');
//   const mainImg = document.querySelector('.main-product-img');
//   if (thumbs.length && mainImg) {
//     thumbs.forEach(t => {
//       t.addEventListener('click', () => {
//         thumbs.forEach(x => x.classList.remove('active'));
//         t.classList.add('active');
//         mainImg.src = t.src;
//       });
//     });
//   }

//   // ---- Counter animation (stats) ----
//   function animateCount(el) {
//     const target = parseInt(el.dataset.count, 10);
//     const duration = 2000;
//     const start = performance.now();
//     const update = (now) => {
//       const progress = Math.min((now - start) / duration, 1);
//       const ease = 1 - Math.pow(1 - progress, 3);
//       el.textContent = Math.round(ease * target).toLocaleString() + (el.dataset.suffix || '');
//       if (progress < 1) requestAnimationFrame(update);
//     };
//     requestAnimationFrame(update);
//   }
//   const statsIo = new IntersectionObserver((entries) => {
//     entries.forEach(e => {
//       if (e.isIntersecting) {
//         animateCount(e.target);
//         statsIo.unobserve(e.target);
//       }
//     });
//   }, { threshold: 0.5 });
//   document.querySelectorAll('[data-count]').forEach(el => statsIo.observe(el));

// });





// ============ HSW EMBROIDERY — SHARED JS ============

document.addEventListener('DOMContentLoaded', () => {

  // ---- Sticky header shadow ----
  const header = document.querySelector('.site-header');
  if (header) {
    window.addEventListener('scroll', () => {
      header.classList.toggle('scrolled', window.scrollY > 20);
    });
  }

  // ---- Mobile menu toggle ----
  const toggle = document.querySelector('.menu-toggle');
  const nav = document.querySelector('.main-nav');
  if (toggle && nav) {
    toggle.addEventListener('click', () => {
      nav.classList.toggle('open');
      toggle.classList.toggle('active');
    });
    // Close menu when clicking outside
    document.addEventListener('click', (e) => {
      if (!toggle.contains(e.target) && !nav.contains(e.target)) {
        nav.classList.remove('open');
        toggle.classList.remove('active');
      }
    });
  }

  // ---- Mobile dropdown inside nav ----
  document.querySelectorAll('.has-dropdown > .nav-link').forEach(link => {
    link.addEventListener('click', (e) => {
      if (window.innerWidth <= 768) {
        e.preventDefault();
        const parent = link.closest('.has-dropdown');
        const isOpen = parent.classList.contains('open');
        document.querySelectorAll('.has-dropdown').forEach(d => d.classList.remove('open'));
        if (!isOpen) parent.classList.add('open');
      }
    });
  });

  // ---- Scroll to top ----
  const scrollBtn = document.querySelector('.scroll-top');
  if (scrollBtn) {
    window.addEventListener('scroll', () => {
      scrollBtn.classList.toggle('visible', window.scrollY > 400);
    });
    scrollBtn.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
  }

  // ---- Accordion ----
  document.querySelectorAll('.accordion-header').forEach(header => {
    header.addEventListener('click', () => {
      const item = header.closest('.accordion-item');
      const isOpen = item.classList.contains('open');
      document.querySelectorAll('.accordion-item').forEach(i => i.classList.remove('open'));
      if (!isOpen) item.classList.add('open');
    });
  });

  // ---- Scroll-reveal (IntersectionObserver) ----
  const revealEls = document.querySelectorAll('[data-reveal]');
  if (revealEls.length) {
    const io = new IntersectionObserver((entries) => {
      entries.forEach(e => {
        if (e.isIntersecting) {
          e.target.classList.add('fade-up');
          io.unobserve(e.target);
        }
      });
    }, { threshold: 0.12 });
    revealEls.forEach(el => io.observe(el));
  }

  // ---- Active nav link ----
  const currentPage = window.location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.nav-link').forEach(link => {
    const href = link.getAttribute('href');
    if (href === currentPage || (currentPage === '' && href === 'index.html')) {
      link.classList.add('active');
    }
  });

  // ---- Product image gallery (product pages) ----
  const thumbs = document.querySelectorAll('.thumb-img');
  const mainImg = document.querySelector('.main-product-img');
  if (thumbs.length && mainImg) {
    thumbs.forEach(t => {
      t.addEventListener('click', () => {
        thumbs.forEach(x => x.classList.remove('active'));
        t.classList.add('active');
        mainImg.src = t.src;
      });
    });
  }

  // ---- Counter animation (stats) ----
  function animateCount(el) {
    const target = parseInt(el.dataset.count, 10);
    const duration = 2000;
    const start = performance.now();
    const update = (now) => {
      const progress = Math.min((now - start) / duration, 1);
      const ease = 1 - Math.pow(1 - progress, 3);
      el.textContent = Math.round(ease * target).toLocaleString() + (el.dataset.suffix || '');
      if (progress < 1) requestAnimationFrame(update);
    };
    requestAnimationFrame(update);
  }
  const statsIo = new IntersectionObserver((entries) => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        animateCount(e.target);
        statsIo.unobserve(e.target);
      }
    });
  }, { threshold: 0.5 });
  document.querySelectorAll('[data-count]').forEach(el => statsIo.observe(el));

});