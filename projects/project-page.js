// Project pages: theme toggle (shared with the homepage through localStorage "theme-v3"),
// the footer year, and the demo video. The video plays muted on its own unless the visitor
// asked for reduced motion; it always has controls.
(function () {
  const root = document.documentElement;
  const toggle = document.getElementById("themeToggle");

  const label = () => {
    const next = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
    toggle?.setAttribute("aria-label", `Switch to ${next} theme`);
  };
  label();
  toggle?.addEventListener("click", () => {
    const next = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
    root.setAttribute("data-theme", next);
    try {
      localStorage.setItem("theme-v3", next);
    } catch (e) {}
    label();
  });

  const year = document.getElementById("year");
  if (year) year.textContent = String(new Date().getFullYear());

  const video = document.querySelector(".pp-video");
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (video && !reduceMotion && "IntersectionObserver" in window) {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) video.play().catch(() => {});
        else video.pause();
      },
      { threshold: 0.4 },
    );
    observer.observe(video);
  }
})();
