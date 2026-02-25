/* =========================================
   NEXTECH — ANIMATIONS & INTERACTIVITY
   ========================================= */

"use strict";

/* ── Navbar scroll ── */
(function () {
  const nav = document.getElementById("navbar");
  const onScroll = () => {
    if (window.scrollY > 20) {
      nav.classList.add("scrolled");
    } else {
      nav.classList.remove("scrolled");
    }
  };
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();
})();

/* ── Hamburger menu ── */
(function () {
  const btn = document.getElementById("hamburger");
  const nav = document.getElementById("navbar");
  if (!btn) return;

  btn.addEventListener("click", () => {
    nav.classList.toggle("menu-open");
    const open = nav.classList.contains("menu-open");
    btn.setAttribute("aria-expanded", open);
    document.body.style.overflow = open ? "hidden" : "";
  });

  // Cerrar al hacer click en enlace
  document.querySelectorAll(".nav-links a").forEach((link) => {
    link.addEventListener("click", () => {
      nav.classList.remove("menu-open");
      document.body.style.overflow = "";
    });
  });
})();

/* ── Hero particles ── */
(function () {
  const container = document.getElementById("particles");
  if (!container) return;

  const COLORS = [
    "rgba(91,79,255,",
    "rgba(0,207,255,",
    "rgba(255,209,102,",
    "rgba(255,255,255,",
  ];

  function createParticle() {
    const p = document.createElement("div");
    p.className = "particle";

    const size = Math.random() * 6 + 2;
    const x = Math.random() * 100;
    const delay = Math.random() * 8;
    const duration = Math.random() * 12 + 8;
    const color = COLORS[Math.floor(Math.random() * COLORS.length)];
    const opacity = Math.random() * 0.5 + 0.2;

    p.style.cssText = `
      width: ${size}px;
      height: ${size}px;
      left: ${x}%;
      bottom: -20px;
      background: ${color}${opacity});
      box-shadow: 0 0 ${size * 3}px ${color}0.3);
      animation-delay: ${delay}s;
      animation-duration: ${duration}s;
    `;
    container.appendChild(p);

    p.addEventListener("animationend", () => {
      p.remove();
      createParticle();
    });
  }

  // Crear partículas iniciales
  for (let i = 0; i < 30; i++) {
    setTimeout(() => createParticle(), Math.random() * 5000);
  }
})();

/* ── Scroll-triggered animations (AOS manual) ── */
(function () {
  const els = document.querySelectorAll("[data-aos]");
  if (!els.length) return;

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("aos-animate");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
  );

  els.forEach((el) => observer.observe(el));
})();

/* ── Counter animation ── */
(function () {
  const counters = document.querySelectorAll(".stat-number[data-target]");
  if (!counters.length) return;

  const easeOut = (t) => 1 - Math.pow(1 - t, 4);

  const animateCounter = (el) => {
    const target = parseInt(el.dataset.target, 10);
    const duration = 2000;
    const start = performance.now();

    const tick = (now) => {
      const elapsed = now - start;
      const progress = Math.min(elapsed / duration, 1);
      const value = Math.floor(easeOut(progress) * target);
      el.textContent = value.toLocaleString("es-MX");
      if (progress < 1) requestAnimationFrame(tick);
      else el.textContent = target.toLocaleString("es-MX");
    };

    requestAnimationFrame(tick);
  };

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          animateCounter(entry.target);
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.5 }
  );

  counters.forEach((c) => observer.observe(c));
})();

/* ── Active nav link on scroll ── */
(function () {
  const sections = document.querySelectorAll("section[id]");
  const links = document.querySelectorAll(".nav-links a[href^='#']");
  if (!sections.length || !links.length) return;

  const setActive = () => {
    let current = "";
    sections.forEach((sec) => {
      const top = sec.offsetTop - 120;
      if (window.scrollY >= top) current = sec.id;
    });

    links.forEach((link) => {
      link.classList.remove("active");
      if (link.getAttribute("href") === `#${current}`) {
        link.classList.add("active");
      }
    });
  };

  window.addEventListener("scroll", setActive, { passive: true });
  setActive();
})();

/* ── Active nav link style ── */
(function () {
  const style = document.createElement("style");
  style.textContent = `
    .nav-links a.active {
      color: var(--primary) !important;
      background: rgba(91,79,255,0.08) !important;
    }
  `;
  document.head.appendChild(style);
})();

/* ── CTA form ── */
(function () {
  const form = document.getElementById("ctaForm");
  if (!form) return;

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const input = form.querySelector("input[type='email']");
    const btn = form.querySelector("button[type='submit']");
    const originalHTML = btn.innerHTML;

    btn.innerHTML = `
      <svg viewBox="0 0 24 24" fill="none" style="width:18px;height:18px">
        <path d="M20 6L9 17l-5-5" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>
      </svg>
      ¡Suscrito!
    `;
    btn.style.background = "linear-gradient(135deg, #10B981, #059669)";
    btn.disabled = true;
    input.value = "";

    setTimeout(() => {
      btn.innerHTML = originalHTML;
      btn.style.background = "";
      btn.disabled = false;
    }, 4000);
  });
})();

/* ── Product cards — botones ── */
(function () {
  document.querySelectorAll(".btn-card").forEach((btn) => {
    btn.addEventListener("click", () => {
      const card = btn.closest(".product-card");
      const product = card.querySelector("h3")?.textContent || "Producto";

      // Feedback visual
      btn.textContent = "✓ Agregado";
      btn.style.background = "var(--primary)";
      btn.style.color = "#fff";
      btn.style.borderColor = "var(--primary)";

      setTimeout(() => {
        btn.textContent = "Ver detalles";
        btn.style.background = "";
        btn.style.color = "";
        btn.style.borderColor = "";
      }, 2500);
    });
  });
})();

/* ── Parallax hero ── */
(function () {
  const heroBg = document.querySelector(".hero-bg-image");
  if (!heroBg || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

  const onScroll = () => {
    const scrolled = window.scrollY;
    if (scrolled < window.innerHeight * 1.2) {
      heroBg.style.transform = `translateY(${scrolled * 0.35}px) scale(1.04)`;
    }
  };

  window.addEventListener("scroll", onScroll, { passive: true });
})();

/* ── Smooth image load fade-in ── */
(function () {
  document.querySelectorAll("img[loading='lazy']").forEach((img) => {
    img.style.opacity = "0";
    img.style.transition = "opacity 0.6s ease";

    if (img.complete) {
      img.style.opacity = "1";
    } else {
      img.addEventListener("load", () => {
        img.style.opacity = "1";
      });
    }
  });
})();

/* ── Gallery lightbox (preview simple) ── */
(function () {
  document.querySelectorAll(".gallery-item").forEach((item) => {
    item.addEventListener("click", () => {
      const img = item.querySelector("img");
      const caption = item.querySelector(".gallery-hover span")?.textContent || "";
      if (!img) return;

      const overlay = document.createElement("div");
      overlay.style.cssText = `
        position: fixed; inset: 0; z-index: 9999;
        background: rgba(13,13,43,0.95);
        display: flex; flex-direction: column;
        align-items: center; justify-content: center;
        padding: 24px; cursor: zoom-out;
        animation: fadeIn 0.3s ease;
      `;

      const picture = document.createElement("img");
      picture.src = img.src;
      picture.alt = img.alt;
      picture.style.cssText = `
        max-width: 90vw; max-height: 80vh;
        border-radius: 16px;
        object-fit: contain;
        box-shadow: 0 32px 80px rgba(0,0,0,0.5);
        width: auto; height: auto;
        animation: scaleIn 0.3s cubic-bezier(0.16,1,0.3,1);
      `;

      const cap = document.createElement("p");
      cap.textContent = caption;
      cap.style.cssText = `
        color: rgba(255,255,255,0.7);
        font-size: 0.9rem;
        margin-top: 16px;
        font-family: var(--font-body, sans-serif);
      `;

      const close = document.createElement("button");
      close.textContent = "✕";
      close.style.cssText = `
        position: absolute; top: 24px; right: 28px;
        color: rgba(255,255,255,0.7);
        font-size: 1.5rem;
        cursor: pointer;
        background: rgba(255,255,255,0.1);
        border: none;
        width: 44px; height: 44px;
        border-radius: 50%;
        display: flex; align-items: center; justify-content: center;
        transition: background 0.2s;
      `;
      close.onmouseenter = () => (close.style.background = "rgba(255,255,255,0.2)");
      close.onmouseleave = () => (close.style.background = "rgba(255,255,255,0.1)");

      // Animaciones inline
      const style = document.createElement("style");
      style.textContent = `
        @keyframes scaleIn {
          from { transform: scale(0.8); opacity: 0; }
          to   { transform: scale(1);   opacity: 1; }
        }
      `;
      document.head.appendChild(style);

      overlay.appendChild(close);
      overlay.appendChild(picture);
      overlay.appendChild(cap);
      document.body.appendChild(overlay);
      document.body.style.overflow = "hidden";

      const dismiss = () => {
        overlay.style.animation = "fadeIn 0.2s ease reverse";
        setTimeout(() => {
          overlay.remove();
          document.body.style.overflow = "";
        }, 200);
      };

      overlay.addEventListener("click", dismiss);
      close.addEventListener("click", (e) => { e.stopPropagation(); dismiss(); });

      document.addEventListener("keydown", function handler(e) {
        if (e.key === "Escape") { dismiss(); document.removeEventListener("keydown", handler); }
      });
    });
  });
})();

console.log("%cNexTech 🚀 Landing Page Cargada", "color:#5B4FFF;font-weight:700;font-size:14px;");
