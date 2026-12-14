// Sorot link navigasi pin yang sedang aktif saat halaman digulir
const navLinks = document.querySelectorAll(".nav-link[data-section]");
const sections = Array.from(navLinks)
  .map((link) => document.getElementById(link.dataset.section))
  .filter(Boolean);

function setActiveNav(id) {
  navLinks.forEach((link) => {
    const isMatch = link.dataset.section === id;
    link.classList.toggle("active", isMatch);
    if (isMatch) {
      link.setAttribute("aria-current", "page");
    } else {
      link.removeAttribute("aria-current");
    }
  });
}

navLinks.forEach((link) => {
  link.addEventListener("click", () => {
    setActiveNav(link.dataset.section);
  });
});

if (sections.length > 0) {
  const observer = new IntersectionObserver(
    (entries) => {
      const visible = entries
        .filter((entry) => entry.isIntersecting)
        .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
      if (visible.length > 0) {
        setActiveNav(visible[0].target.id);
      }
    },
    { rootMargin: "-22% 0px -55% 0px", threshold: [0.05, 0.25, 0.5] }
  );

  sections.forEach((sec) => observer.observe(sec));
}

// Switcher tab artefak Figma pada bagian 5. Prototype
const protoTabs = document.querySelectorAll(".proto-tab");
const protoIframe = document.getElementById("proto-embed-iframe");

if (protoTabs.length > 0 && protoIframe) {
  protoIframe.addEventListener("load", () => {
    protoIframe.classList.remove("is-switching");
  });

  protoTabs.forEach((tab) => {
    tab.addEventListener("click", () => {
      const nextSrc = tab.dataset.embed;
      if (!nextSrc || protoIframe.getAttribute("src") === nextSrc) return;

      protoIframe.classList.add("is-switching");
      protoIframe.setAttribute("src", nextSrc);
      if (tab.dataset.title) {
        protoIframe.setAttribute("title", tab.dataset.title);
      }

      protoTabs.forEach((btn) => {
        const isActive = btn === tab;
        btn.classList.toggle("active", isActive);
        btn.setAttribute("aria-selected", String(isActive));
      });
    });
  });
}

// ================= ANIMASI HALUS (SCROLL PROGRESS, NAVBAR SHADOW & REVEAL) =================
const navbar = document.getElementById("navbar");
if (navbar) {
  const progressBar = document.createElement("div");
  progressBar.className = "scroll-progress";
  progressBar.setAttribute("aria-hidden", "true");
  navbar.appendChild(progressBar);

  const updateScrollUI = () => {
    const scrollTop = window.scrollY || document.documentElement.scrollTop;
    const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
    const pct = maxScroll > 0 ? Math.min(100, (scrollTop / maxScroll) * 100) : 0;

    progressBar.style.width = `${pct}%`;
    navbar.classList.toggle("is-scrolled", scrollTop > 16);
  };

  updateScrollUI();
  window.addEventListener("scroll", updateScrollUI, { passive: true });
  window.addEventListener("resize", updateScrollUI, { passive: true });
}

// Scroll-reveal lembut sekali jalan untuk elemen utama tiap fase
const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
if (!prefersReduced && "IntersectionObserver" in window) {
  document.documentElement.classList.add("js-anim");

  const revealTargets = document.querySelectorAll(
    ".section-header, .card, .maroon-box, .highlight-box, .figma-wrapper, .flow-step, .decision-item"
  );

  revealTargets.forEach((el) => {
    el.classList.add("reveal");

    // Stagger tipis hanya untuk item berdampingan di grid
    const parent = el.parentElement;
    if (
      parent &&
      (parent.classList.contains("grid-2") ||
        parent.classList.contains("grid-3") ||
        parent.classList.contains("decision-grid"))
    ) {
      const idx = Array.from(parent.children).indexOf(el);
      el.style.setProperty("--reveal-delay", `${Math.min(idx, 3) * 70}ms`);
    }
  });

  const revealObserver = new IntersectionObserver(
    (entries, obs) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          obs.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.08, rootMargin: "0px 0px -40px 0px" }
  );

  revealTargets.forEach((el) => revealObserver.observe(el));
}
