export async function setupCommonPageElemenets(title, description) {
    await loadHeader();
    await loadMainTopContainer(title, description);
    await loadFooter();
    initTheme();
    bindThemeButton();
    bindHeaderExpanderButton();
}

async function loadHeader() {
    const response = await fetch("header.html");
    let data = await response.text();

    document.getElementById("header").innerHTML = data;
}

function bindHeaderExpanderButton() {
    let navMenu = document.getElementById("nav-inner-menu");
    document.getElementById("nav-inner-toggle-button").addEventListener("click", function() {
        navMenu.classList.toggle("nav-open");
    })
}

async function loadMainTopContainer(title, description) {
    const response = await fetch("main-top-container.html");
    let data = await response.text();

    data = data
        .replace("{TITLE}", title)
        .replace("{DESCRIPTION}", description);

    document.getElementById("main-top-container").innerHTML = data;
}

async function loadFooter() {
    const [footerTemplate] = await Promise.all([
        fetch("footer.html").then(r => r.text()),
    ]);

    let footerHTML = footerTemplate;

    document.getElementById("footer").innerHTML = footerHTML;
}

export async function loadContentSection(sections) {
    const [sidebarTemplate, sectionTemplate] = await Promise.all([
        fetch("sidebar-navigation-menu-entry.html").then(r => r.text()),
        fetch("content-section.html").then(r => r.text())
    ]);

    let sidebarHTML = "";
    let contentHTML = "";

    for (const section of sections) {
        sidebarHTML += sidebarTemplate
            .replace("{ID}", section.id)
            .replace("{TITLE}", section.title);

        let imgStyleClass = "content-img-large";
        if (section.imgStyleClass !== undefined) {
            imgStyleClass = section.imgStyleClass;
        }

        let sectionHTML = sectionTemplate
            .replace("{ID}", section.id)
            .replace("{TITLE}", section.title)
            .replace("{INFO}", section.info)

        let imageHTML = "";
        if (section.imgPath !== undefined) {
            imageHTML = `<img class="content-img ${imgStyleClass}" src="${section.imgPath}">`
        }

        sectionHTML = sectionHTML
            .replace("{IMAGE}", imageHTML)

        if (section.links !== undefined && section.links.length > 0) {
            let linksHTML = `
                <p class="paragraph-text">{LINKSTITLE}</p>
                    <ul class="paragraph-text">
                `;

            let linksTitle = "Links:";
            if (section.linksTitle !== undefined) {
                linksTitle = section.linksTitle;
            }

            linksHTML = linksHTML
                .replace("{LINKSTITLE}", linksTitle);


            for (const link of section.links) {
                if (link.url !== undefined) {
                    linksHTML += `
                    <li>
                        <a class="hyper-link" href="${link.url}">
                            ${link.title}
                        </a>
                    </li>
                    `;
                }
                else {
                    linksHTML += `
                    <li>
                        <p class="paragraph-text">
                            ${link.title}
                        </p>
                    </li>
                    `;
                }
            }
            linksHTML += "</ul>"

            sectionHTML = sectionHTML
                .replace("{LINKS}", linksHTML)
        }
        else {
            sectionHTML = sectionHTML
                .replace("{LINKS}", "")
        }


        let sectionContetntHTML = "";
        if (section.sectionHtml !== undefined) {
            sectionContetntHTML = await fetch(`${section.sectionHtml}`).then(r => r.text());
        }

        sectionHTML = sectionHTML
            .replace("{CONTENT}", sectionContetntHTML);

        contentHTML += sectionHTML;
    }

    document.getElementById("sidebar-navigation-list").innerHTML += sidebarHTML;
    document.getElementById("content-sections-container").innerHTML += contentHTML;
}

// Theme setup
function initTheme() {
    const saved = localStorage.getItem("theme") || "dark";

    toggleThemeButtonImages(saved);

    document.documentElement.setAttribute("data-theme", saved);
}

function toggleThemeButtonImages(theme) {
    const lightThemeImg = document.getElementById("light-theme-img");
    const darkThemeImg = document.getElementById("dark-theme-img");

    if (theme == "dark") {
        lightThemeImg.classList.remove("hidden");
        darkThemeImg.classList.add("hidden");
    }
    else {
        lightThemeImg.classList.add("hidden");
        darkThemeImg.classList.remove("hidden");
    }
}

function setTheme(theme) {
    document.documentElement.setAttribute("data-theme", theme);

    toggleThemeButtonImages(theme);

    localStorage.setItem("theme", theme);
}

function bindThemeButton() {
    const btn = document.querySelector("#theme-toggle");

    btn.addEventListener("click", function() {
        const current = document.documentElement.getAttribute("data-theme");

        const next = current === "light" ? "dark" : "light";

        setTheme(next);
    });
}
// Theme
