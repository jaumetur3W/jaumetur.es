/**
 * Sistema de movimiento unificado y ligero (móvil primero).
 * - Solo propiedades aceleradas por GPU (transform, opacity).
 * - Barra de progreso de lectura fija arriba.
 * - Aparición escalonada al hacer scroll (IntersectionObserver).
 * - Parallax sutil en escaparates de proyecto ([data-parallax], .av-phone).
 * - Inclinación sutil en tarjetas solo en ratón/puntero fino ([data-tilt]).
 * Respeta prefers-reduced-motion y no oculta contenido si falla JS.
 */
const setupMotion = () => {
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)").matches;

  // Compatibilidad con marcas existentes
  document.querySelectorAll<HTMLElement>("[data-split]").forEach((el) => {
    el.classList.add("is-split");
    el.querySelectorAll(".mark-draw").forEach((m) => m.classList.add("is-visible"));
  });
  document.querySelectorAll("[data-reveal]").forEach((el) => el.classList.add("is-visible"));
  document.querySelectorAll<HTMLElement>(".divider-line").forEach((l) => l.classList.add("is-drawn"));

  if (reduce) return;

  // 1. Barra de progreso de lectura en la parte superior
  let progressBar = document.getElementById("scroll-progress");
  if (!progressBar) {
    progressBar = document.createElement("div");
    progressBar.id = "scroll-progress";
    progressBar.setAttribute("aria-hidden", "true");
    document.body.appendChild(progressBar);
  }

  // 2. Parallax sutil en los móviles de AVISA/TranIA y elementos [data-parallax]
  const parallaxTargets = Array.from(
    document.querySelectorAll<HTMLElement>("[data-parallax], .av-phone-back, .av-phone-front"),
  );

  let rafPending = false;
  const updateScrollEffects = () => {
    rafPending = false;
    const scrollY = window.scrollY;
    const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
    const ratio = Math.min(1, Math.max(0, scrollY / maxScroll));
    progressBar!.style.transform = `scaleX(${ratio.toFixed(4)})`;

    if (parallaxTargets.length) {
      const vh = window.innerHeight;
      for (const el of parallaxTargets) {
        const rect = el.getBoundingClientRect();
        if (rect.bottom < -120 || rect.top > vh + 120) continue;
        let speed = Number(el.dataset.parallax);
        if (!Number.isFinite(speed)) {
          speed = el.classList.contains("av-phone-back") ? -0.1 : 0.08;
        }
        const offset = Math.max(-44, Math.min(44, (scrollY - (rect.top + scrollY - vh * 0.35)) * speed));
        el.style.setProperty("--px-y", `${offset.toFixed(1)}px`);
      }
    }
  };

  const requestScrollUpdate = () => {
    if (!rafPending) {
      rafPending = true;
      requestAnimationFrame(updateScrollEffects);
    }
  };

  updateScrollEffects();
  if (!(window as unknown as Record<string, boolean>).__motionScrollBound) {
    (window as unknown as Record<string, boolean>).__motionScrollBound = true;
    window.addEventListener("scroll", requestScrollUpdate, { passive: true });
    window.addEventListener("resize", requestScrollUpdate, { passive: true });
  }

  // 3. Aparición escalonada al hacer scroll
  if ("IntersectionObserver" in window) {
    const groups = document.querySelectorAll<HTMLElement>(
      "[data-stagger], .proj-grid, .steps, .svc-list",
    );
    groups.forEach((group) => {
      if (group.dataset.motionBound) return;
      group.dataset.motionBound = "true";
      const kids = Array.from(group.children) as HTMLElement[];
      if (!kids.length) return;

      const rect = group.getBoundingClientRect();
      // Si ya está visible en pantalla al cargar, no ocultarlo
      if (rect.top < window.innerHeight * 0.92) return;

      kids.forEach((k) => {
        k.style.opacity = "0";
        k.style.transform = "translateY(16px)";
        k.style.transition =
          "opacity 480ms cubic-bezier(0.16, 1, 0.3, 1), transform 520ms cubic-bezier(0.16, 1, 0.3, 1)";
      });

      const io = new IntersectionObserver(
        (entries) => {
          if (!entries.some((e) => e.isIntersecting)) return;
          kids.forEach((k, i) => {
            k.style.transitionDelay = `${Math.min(i * 55, 330)}ms`;
            k.style.opacity = "1";
            k.style.transform = "translateY(0)";
          });
          setTimeout(() => {
            kids.forEach((k) => {
              k.style.transition = "";
              k.style.transitionDelay = "";
              k.style.transform = "";
            });
          }, 950);
          io.disconnect();
        },
        { rootMargin: "0px 0px -6% 0px", threshold: 0.04 },
      );
      io.observe(group);
    });

    // Reglas y bloques de sección
    document.querySelectorAll<HTMLElement>(".sec > .wrap, .offer, .pj-facts").forEach((el) => {
      if (el.dataset.motionReveal) return;
      el.dataset.motionReveal = "true";
      const rect = el.getBoundingClientRect();
      if (rect.top < window.innerHeight * 0.95) return;
      el.classList.add("motion-pending");
      const io = new IntersectionObserver(
        (entries) => {
          if (!entries.some((e) => e.isIntersecting)) return;
          el.classList.remove("motion-pending");
          el.classList.add("motion-in");
          io.disconnect();
        },
        { rootMargin: "0px 0px -5% 0px", threshold: 0.04 },
      );
      io.observe(el);
    });
  }

  // 4. Inclinación sutil en tarjetas solo con ratón (no afecta al táctil)
  if (finePointer) {
    document.querySelectorAll<HTMLElement>("[data-tilt]").forEach((card) => {
      if (card.dataset.tiltBound) return;
      card.dataset.tiltBound = "true";
      card.addEventListener("pointermove", (e) => {
        const r = card.getBoundingClientRect();
        const x = (e.clientX - r.left) / r.width - 0.5;
        const y = (e.clientY - r.top) / r.height - 0.5;
        card.style.transform = `perspective(900px) rotateX(${(-y * 4).toFixed(2)}deg) rotateY(${(x * 4).toFixed(2)}deg) translateY(-3px)`;
      });
      card.addEventListener("pointerleave", () => {
        card.style.transform = "";
      });
    });
  }
};

setupMotion();
document.addEventListener("astro:page-load", setupMotion);
