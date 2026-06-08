import { setupCommonPageElemenets, loadContentSection } from "./components.js";

document.addEventListener("DOMContentLoaded", async function() {
    await setupCommonPageElemenets("Released Projects",
        "Here you can see the collection of my released projects!");

    const response = await fetch("/data/products.json");
    const sections = await response.json();
    await loadContentSection(sections);

    document.body.classList.remove("body-loading");
});
