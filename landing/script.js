/**
 * Configuración centralizada de la landing page.
 * Edita estos valores para actualizar WhatsApp, precios o el video del Hero.
 */
const CONFIG = {
  whatsappNumber: "584124078366",
  whatsappMessage:
    "Hola Edixon, vi tu página de SeDev y quiero reservar mi cupo en la Edición Fundadora ($49 USD) del curso de Desarrollo con IA.",
  founderPrice: "$49",
  regularPrice: "$89",
  /**
   * Pega aquí el enlace de tu video de 60 segundos cuando lo grabes.
   * Soporta YouTube, Vimeo o ruta local/remota .mp4
   */
  heroVideoUrl: "",
};

function buildWhatsAppUrl() {
  const cleanNumber = CONFIG.whatsappNumber.replace(/[^\d]/g, "");
  const encodedMsg = encodeURIComponent(CONFIG.whatsappMessage);
  return `https://wa.me/${cleanNumber}?text=${encodedMsg}`;
}

function trackCtaClick(source) {
  if (typeof window.fbq === "function") {
    window.fbq("track", "InitiateCheckout", {
      content_name: source,
      value: 49,
      currency: "USD",
    });
  }
  if (window.ttq && typeof window.ttq.track === "function") {
    window.ttq.track("ClickButton", {
      content_name: source,
      value: 49,
      currency: "USD",
    });
  }
  if (typeof window.gtag === "function") {
    window.gtag("event", "whatsapp_cta_click", { cta_location: source });
  }
}

function initWhatsAppLinks() {
  document.querySelectorAll("[data-wa-cta]").forEach((btn) => {
    const source = btn.getAttribute("data-wa-cta") || "cta";
    btn.setAttribute("href", buildWhatsAppUrl());
    btn.setAttribute("target", "_blank");
    btn.setAttribute("rel", "noopener noreferrer");
    btn.addEventListener("click", () => trackCtaClick(source));
  });
}

function initPrices() {
  document.querySelectorAll("[data-founder-price]").forEach((el) => {
    const hasUsd = el.textContent.includes("USD");
    el.textContent = hasUsd ? `${CONFIG.founderPrice} USD` : CONFIG.founderPrice;
  });
  document.querySelectorAll("[data-regular-price]").forEach((el) => {
    const hasUsd = el.textContent.includes("USD");
    el.textContent = hasUsd ? `${CONFIG.regularPrice} USD` : CONFIG.regularPrice;
  });
}

function parseEmbedUrl(rawUrl) {
  if (!rawUrl) return null;
  const trimmed = rawUrl.trim();
  if (!trimmed) return null;

  if (/\.(mp4|webm|ogg)(\?.*)?$/i.test(trimmed)) {
    return { type: "video", src: trimmed };
  }

  const ytMatch = trimmed.match(
    /(?:youtube\.com\/watch\?v=|youtu\.be\/|youtube\.com\/embed\/|youtube\.com\/shorts\/)([A-Za-z0-9_-]{6,})/
  );
  if (ytMatch) {
    return {
      type: "iframe",
      src: `https://www.youtube.com/embed/${ytMatch[1]}?autoplay=1&rel=0`,
    };
  }

  const vimeoMatch = trimmed.match(/vimeo\.com\/(\d+)/);
  if (vimeoMatch) {
    return {
      type: "iframe",
      src: `https://player.vimeo.com/video/${vimeoMatch[1]}?autoplay=1`,
    };
  }

  return null;
}

function initHeroVideo() {
  const container = document.getElementById("hero-video-container");
  const playBtn = document.getElementById("hero-play-btn");
  const statusText = document.getElementById("video-status-text");
  if (!container || !playBtn) return;

  playBtn.addEventListener("click", () => {
    const parsed = parseEmbedUrl(CONFIG.heroVideoUrl);
    if (!parsed) {
      if (statusText) {
        statusText.textContent =
          "El video de presentación estará disponible pronto. Puedes revisar el temario abajo o escribir por WhatsApp.";
      }
      return;
    }

    container.innerHTML = "";
    if (parsed.type === "video") {
      const video = document.createElement("video");
      video.src = parsed.src;
      video.controls = true;
      video.autoplay = true;
      video.playsInline = true;
      container.appendChild(video);
    } else {
      const iframe = document.createElement("iframe");
      iframe.src = parsed.src;
      iframe.title = "Presentación del curso — Edixon Serrano (@SeDev)";
      iframe.allow =
        "accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture";
      iframe.allowFullscreen = true;
      container.appendChild(iframe);
    }
  });
}

function initAccordions() {
  document.querySelectorAll("[data-accordion-group]").forEach((group) => {
    group.querySelectorAll(".accordion-trigger").forEach((trigger) => {
      trigger.addEventListener("click", () => {
        const item = trigger.closest(".accordion-item");
        const panelId = trigger.getAttribute("aria-controls");
        const panel = panelId ? document.getElementById(panelId) : null;
        if (!item || !panel) return;

        const isOpen = trigger.getAttribute("aria-expanded") === "true";
        trigger.setAttribute("aria-expanded", String(!isOpen));
        item.classList.toggle("is-open", !isOpen);
        panel.hidden = isOpen;
      });
    });
  });
}

/**
 * Tagline reveal palabra por palabra al hacer scroll (B11)
 * Throttled via requestAnimationFrame; respeta prefers-reduced-motion.
 */
function initTaglineReveal() {
  const el = document.querySelector("[data-reveal-words]");
  if (!el) return;

  const words = el.textContent.trim().split(/\s+/);
  el.textContent = "";
  const spans = words.map((word, index) => {
    const span = document.createElement("span");
    span.className = "reveal-word";
    span.textContent = word;
    el.appendChild(span);
    if (index < words.length - 1) {
      el.appendChild(document.createTextNode(" "));
    }
    return span;
  });

  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    spans.forEach((s) => s.classList.add("is-lit"));
    return;
  }

  let ticking = false;
  const updateWords = () => {
    const rect = el.getBoundingClientRect();
    const vh = window.innerHeight;
    const start = vh * 0.88;
    const end = vh * 0.32;
    const progress = Math.min(1, Math.max(0, (start - rect.top) / (start - end)));
    const litCount = Math.round(progress * spans.length);

    spans.forEach((span, idx) => {
      span.classList.toggle("is-lit", idx < litCount);
    });
    ticking = false;
  };

  const onScroll = () => {
    if (!ticking) {
      window.requestAnimationFrame(updateWords);
      ticking = true;
    }
  };

  window.addEventListener("scroll", onScroll, { passive: true });
  window.addEventListener("resize", onScroll, { passive: true });
  updateWords();
}

/**
 * Scroll reveals de secciones (B7) — una sola vez con IntersectionObserver.
 */
function initScrollReveals() {
  const sections = document.querySelectorAll(".reveal-on-scroll");
  if (!sections.length) return;

  if (
    window.matchMedia("(prefers-reduced-motion: reduce)").matches ||
    !("IntersectionObserver" in window)
  ) {
    sections.forEach((sec) => sec.classList.add("is-visible"));
    return;
  }

  const observer = new IntersectionObserver(
    (entries, obs) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          obs.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12 }
  );

  sections.forEach((sec) => observer.observe(sec));
}

function initStickyMobileBar() {
  const sentinel = document.getElementById("hero-cta-sentinel");
  const stickyBar = document.getElementById("sticky-mobile-bar");
  if (!sentinel || !stickyBar || !("IntersectionObserver" in window)) return;

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        const shouldShow = !entry.isIntersecting && entry.boundingClientRect.top < 0;
        stickyBar.classList.toggle("is-visible", shouldShow);
        stickyBar.setAttribute("aria-hidden", String(!shouldShow));
      });
    },
    { threshold: 0 }
  );

  observer.observe(sentinel);
}

document.addEventListener("DOMContentLoaded", () => {
  initPrices();
  initWhatsAppLinks();
  initHeroVideo();
  initAccordions();
  initTaglineReveal();
  initScrollReveals();
  initStickyMobileBar();
});
