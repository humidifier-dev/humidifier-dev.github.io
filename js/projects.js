import { setupCommonPageElemenets, loadContentSection } from "./components.js";

document.addEventListener("DOMContentLoaded", async function() {
    await setupCommonPageElemenets("Projects",
        "Here you can see a couple of my interesting projects!");

    const response = await fetch("/data/projects.json");
    const sections = await response.json();
    await loadContentSection(sections);

    var collapsibles = document.getElementsByClassName("collapsible");
    var i;

    for (i = 0; i < collapsibles.length; i++) {
        collapsibles[i].addEventListener("click", function() {
            this.classList.toggle("collapsible-active");
            var content = this.nextElementSibling;
            var indicator = this.querySelector("#solar-engine-sub-content-toggle-indicator");
            if (content.style.display === "block") {
                content.style.display = "none";
                indicator.textContent = "+"
            } else {
                content.style.display = "block";
                indicator.textContent = "−"
            }
        })
    }

    document.body.classList.remove("body-loading");
});
