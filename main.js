import { groups } from "./data.js";

const getTime = () => {
    const now = new Date();
    const hours = String(now.getHours()).padStart(2, '0');
    const minutes = String(now.getMinutes()).padStart(2, '0');
    const seconds = String(now.getSeconds()).padStart(2, '0');

    document.getElementById('time').textContent = `${hours}:${minutes}:${seconds}`;
}

getTime();
const timeInterval = setInterval(getTime, 1000);

const searchBar = document.getElementById('searchbar');
const searchButton = document.getElementById('searchButton');

function searchFunction() {
    const query = searchBar.value.trim();

    // do nothing if search bar is empty
    if (query === "") {
        return;
    }

    const encodedQuery = encodeURIComponent(query);

    // Bing search url
    const searchUrl = `https://www.bing.com/search?q=${encodedQuery}`;

    window.open(searchUrl, "_blank");
}

searchButton.addEventListener('click', searchFunction);

searchBar.addEventListener("keydown", (event) => {
    if (event.key === "Enter") {
        searchFunction();
    }
});

const themeToggle = document.getElementById('themeToggle');

function updateThemeButton() {
    const darkModeEnabled = document.body.classList.contains('dark-mode');

    themeToggle.textContent = darkModeEnabled
        ? "Light Mode"
        : "Dark Mode";

    themeToggle.setAttribute(
        "aria-label",
        darkModeEnabled
            ? "Switch to light mode"
            : "Switch to dark mode"
    );
}

function applySavedTheme() {
    const savedTheme = localStorage.getItem("theme");

    if (savedTheme === "dark") {
        document.body.classList.add("dark-mode");
    }

    updateThemeButton();
}

themeToggle.addEventListener("click", () => {
    document.body.classList.toggle("dark-mode");

    const darkModeEnabled =
        document.body.classList.contains("dark-mode");

    localStorage.setItem(
        "theme",
        darkModeEnabled ? "dark" : "light"
    );

    updateThemeButton();
});

applySavedTheme();

function createLinkCard(link) {
    return `
        <div class="col-12 col-sm-6 col-lg-4">
            <a
                class="card link-card h-100 text-decoration-none"
                href="${link.url}"
                target="_blank"
                rel="noopener noreferrer"
            >
                <div class="card-body d-flex align-items-center gap-3">
                    <span class="link-icon fs-2">${link.icon}</span>

                    <span class="card-title mb-0">
                        ${link.name}
                    </span>
                </div>
            </a>
        </div>
    `;
}

function createGroup(group) {
    return `
        <section class="link-group w-100 mb-5">
            <h2 class="h4 text-center mb-3">
                ${group.title}
            </h2>

            <div class="row g-3">
                ${group.links.map(createLinkCard).join("")}
            </div>
        </section>
    `;
}

const app = document.getElementById("app");

app.innerHTML = groups
    .map(createGroup)
    .join("");