import { setupCommonPageElemenets, loadContentSection } from "./components.js";

document.addEventListener("DOMContentLoaded", async function() {
    await setupCommonPageElemenets("Professional Experience",
        "Here you can find a detailed description of my professional experience!");

    const response = await fetch("/data/work-experience.json");
    const sections = await response.json();
    await loadContentSection(sections);

    document.body.classList.remove("body-loading");
});
