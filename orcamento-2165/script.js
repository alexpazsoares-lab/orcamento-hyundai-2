const revealBlocks = document.querySelectorAll(".reveal-block");

const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
      }
    });
  },
  { threshold: 0.14 }
);

revealBlocks.forEach((block) => revealObserver.observe(block));

document.querySelectorAll(".tilt-card, .budget-list article, .condition-grid article, .deadline-grid article, .total-card").forEach((card) => {
  card.addEventListener("pointermove", (event) => {
    const rect = card.getBoundingClientRect();
    const x = (event.clientX - rect.left) / rect.width - 0.5;
    const y = (event.clientY - rect.top) / rect.height - 0.5;
    card.style.setProperty("--tilt-x", `${(-y * 5).toFixed(2)}deg`);
    card.style.setProperty("--tilt-y", `${(x * 5).toFixed(2)}deg`);
  });

  card.addEventListener("pointerleave", () => {
    card.style.setProperty("--tilt-x", "0deg");
    card.style.setProperty("--tilt-y", "0deg");
  });
});

document.getElementById("printButton")?.addEventListener("click", () => window.print());

document.querySelectorAll("[data-compare]").forEach((compare) => {
  const setPosition = (clientX) => {
    const rect = compare.getBoundingClientRect();
    const ratio = Math.min(0.96, Math.max(0.04, (clientX - rect.left) / rect.width));
    compare.style.setProperty("--compare-pos", `${(ratio * 100).toFixed(2)}%`);
    compare.style.setProperty("--compare-pos-num", ratio.toFixed(4));
  };

  compare.addEventListener("pointerdown", (event) => {
    compare.setPointerCapture(event.pointerId);
    setPosition(event.clientX);
  });

  compare.addEventListener("pointermove", (event) => {
    if (event.buttons) {
      setPosition(event.clientX);
    }
  });
});
