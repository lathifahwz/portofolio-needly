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
  protoTabs.forEach((tab) => {
    tab.addEventListener("click", () => {
      const nextSrc = tab.dataset.embed;
      if (!nextSrc || protoIframe.getAttribute("src") === nextSrc) return;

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
