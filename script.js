// Tell the CSS that JavaScript is running (scroll animations only apply then,
// so the page is still fully visible if JS fails to load).
document.documentElement.classList.replace("no-js", "js");

// "Save as PDF" opens the browser's print dialog. The print styles in style.css
// turn the page into a clean resume — choose "Save as PDF" as the printer.
document.getElementById("printBtn").addEventListener("click", () => window.print());

// Keep the footer year current.
document.getElementById("year").textContent = new Date().getFullYear();

// Scroll reveal: each item eases in once when it reaches the screen.
const items = document.querySelectorAll(
  ".block h2, .project, .timeline li, .skills div, .edu, .contact p, .contact .cta"
);
items.forEach((el) => el.classList.add("reveal"));

if ("IntersectionObserver" in window) {
  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("in");
          io.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.15, rootMargin: "0px 0px -40px 0px" }
  );
  items.forEach((el) => io.observe(el));
} else {
  items.forEach((el) => el.classList.add("in"));
}

// Timeline: the violet line grows as you scroll through your career.
const timeline = document.querySelector(".timeline");
function updateTimeline() {
  const rect = timeline.getBoundingClientRect();
  const viewMid = window.innerHeight * 0.65;
  const progress = Math.min(1, Math.max(0, (viewMid - rect.top) / rect.height));
  timeline.style.setProperty("--progress", progress.toFixed(3));
}
window.addEventListener("scroll", updateTimeline, { passive: true });
window.addEventListener("resize", updateTimeline);
updateTimeline();
