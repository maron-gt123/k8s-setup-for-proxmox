// Add a subtle, accessible click response to service cards.
document.querySelectorAll(".service-card").forEach((card) => {
  card.addEventListener("pointerdown", () => {
    card.classList.add("is-pressed");
  });

  const release = () => card.classList.remove("is-pressed");
  card.addEventListener("pointerup", release);
  card.addEventListener("pointercancel", release);
  card.addEventListener("pointerleave", release);
});
