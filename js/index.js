import { setupCommonPageElemenets } from "./components.js"

document.addEventListener("DOMContentLoaded", async function() {
    await setupCommonPageElemenets("Aleksander Samarin",
        "C++ video game software developer");

    document.body.classList.remove("body-loading");
});
