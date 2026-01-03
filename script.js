(() => {
  const nav = document.getElementById("pillnav");
  const links = nav ? Array.from(nav.querySelectorAll("a[href^='#']")) : [];
  const sections = links
    .map(a => document.querySelector(a.getAttribute("href")))
    .filter(Boolean);

  try {
    if ("IntersectionObserver" in window && sections.length) {
      const io = new IntersectionObserver((entries) => {
        const visible = entries
          .filter(e => e.isIntersecting)
          .sort((a,b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (!visible) return;

        const id = "#" + visible.target.id;
        links.forEach(a => a.classList.toggle("active", a.getAttribute("href") === id));
      }, { rootMargin: "-30% 0px -62% 0px", threshold: [0.08, 0.14, 0.22, 0.30] });

      sections.forEach(s => io.observe(s));
    }
  } catch (e) {
    // don't let nav highlighting break image loading
    console.warn("Nav highlight disabled:", e);
  }
})();

document.querySelectorAll(".media").forEach((wrap) => {
  const img = wrap.querySelector("img");
  if (!img) return;

  const markLoaded = () => wrap.classList.add("loaded");
  const markMissing = () => wrap.classList.remove("loaded");

  if (img.complete && img.naturalWidth > 0) markLoaded();

  img.addEventListener("load", () => markLoaded());
  img.addEventListener("error", () => markMissing());
});

document.querySelectorAll("[data-carousel]").forEach((root) => {
  const slides = Array.from(root.querySelectorAll(".carSlide"));
  const prev = root.querySelector("[data-prev]");
  const next = root.querySelector("[data-next]");

  let i = Math.max(0, slides.findIndex(s => s.classList.contains("is-active")));

  const show = (k) => {
    slides.forEach((s, idx) => s.classList.toggle("is-active", idx === k));
    i = k;
  };

  prev?.addEventListener("click", () => show((i - 1 + slides.length) % slides.length));
  next?.addEventListener("click", () => show((i + 1) % slides.length));
});

const topBtn = document.getElementById("topBtn");
window.addEventListener("scroll", () => {
  if (!topBtn) return;
  topBtn.classList.toggle("show", window.scrollY > 650);
});
topBtn?.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));