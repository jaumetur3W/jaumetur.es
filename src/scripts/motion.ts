/**
 * Movimiento sobrio: solo una aparición corta (opacidad y 8 px) en los bloques
 * marcados con [data-stagger]. Sin cursor propio, sin inclinaciones, sin titulares
 * que se montan letra a letra ni scroll horizontal. Todo es opcional: sin JS o con
 * prefers-reduced-motion la página ya es legible.
 */
const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

// Compatibilidad con marcas antiguas: los titulares se muestran tal cual.
document.querySelectorAll<HTMLElement>("[data-split]").forEach((el) => {
  el.classList.add("is-split");
  el.querySelectorAll(".mark-draw").forEach((m) => m.classList.add("is-visible"));
});
document.querySelectorAll("[data-reveal]").forEach((el) => el.classList.add("is-visible"));
document.querySelectorAll<HTMLElement>(".divider-line").forEach((l) => l.classList.add("is-drawn"));

if (!reduce && "IntersectionObserver" in window) {
  document.querySelectorAll<HTMLElement>("[data-stagger]").forEach((group) => {
    const kids = Array.from(group.children) as HTMLElement[];
    kids.forEach((k) => {
      k.style.opacity = "0";
      k.style.transform = "translateY(8px)";
      k.style.transition = "opacity 350ms ease-out, transform 350ms ease-out";
    });
    const io = new IntersectionObserver(
      (entries) => {
        if (!entries.some((e) => e.isIntersecting)) return;
        kids.forEach((k, i) => {
          k.style.transitionDelay = `${i * 40}ms`;
          k.style.opacity = "1";
          k.style.transform = "none";
        });
        io.disconnect();
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.05 },
    );
    io.observe(group);
  });
}
