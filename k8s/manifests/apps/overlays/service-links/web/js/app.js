
document.querySelectorAll("[data-copy]").forEach((button) => {
  button.addEventListener("click", async () => {
    const value = button.dataset.copy;
    const original = button.textContent;

    try {
      await navigator.clipboard.writeText(value);
      button.textContent = "COPIED";
    } catch {
      button.textContent = "FAILED";
    }

    setTimeout(() => {
      button.textContent = original;
    }, 1500);
  });
});
