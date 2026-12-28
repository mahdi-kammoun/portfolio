document.querySelectorAll(".parcours-toggle").forEach((toggle) => {
    const panel = document.getElementById(toggle.getAttribute("aria-controls"));

    if (!panel) {
        return;
    }

    toggle.addEventListener("click", () => {
        const isExpanded = toggle.getAttribute("aria-expanded") === "true";
        toggle.setAttribute("aria-expanded", String(!isExpanded));
        panel.setAttribute("aria-hidden", String(isExpanded));
        panel.classList.toggle("is-open", !isExpanded);
        panel.style.maxHeight = isExpanded ? "0px" : `${panel.scrollHeight}px`;
    });
});

document.querySelectorAll(".progress-fill").forEach((bar) => {
    const progress = Number(bar.dataset.progress);

    if (Number.isFinite(progress) && progress >= 0 && progress <= 100) {
        requestAnimationFrame(() => {
            bar.style.width = `${progress}%`;
        });
    }
});