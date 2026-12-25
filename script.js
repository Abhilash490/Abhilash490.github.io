
// GET ELEMENTS

const navLinks = document.querySelectorAll(".nav-link");
const pages = document.querySelectorAll(".page");
const sidebar = document.getElementById("sidebar");
const menuToggle = document.getElementById("menuToggle");


// MOBILE SIDEBAR

function closeSidebar() {
    sidebar.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.innerHTML = '<i class="fa-solid fa-bars"></i>';
}

menuToggle.addEventListener("click", () => {

    const isOpen = sidebar.classList.toggle("open");

    menuToggle.setAttribute("aria-expanded", String(isOpen));

    menuToggle.innerHTML = isOpen
        ? '<i class="fa-solid fa-xmark"></i>'
        : '<i class="fa-solid fa-bars"></i>';

});


// PAGE NAVIGATION

function showPage(pageId) {

    const selectedPage = document.getElementById(pageId);

    if (!selectedPage || !selectedPage.classList.contains("page")) {
        return;
    }

    pages.forEach(page => {
        page.classList.remove("active");
    });

    navLinks.forEach(link => {

        const isActive = link.dataset.page === pageId;

        link.classList.toggle("active", isActive);

        if (isActive) {
            link.setAttribute("aria-current", "page");
        } else {
            link.removeAttribute("aria-current");
        }

    });

    selectedPage.classList.add("active");

    closeSidebar();

    window.scrollTo({
        top: 0,
        behavior: "instant"
    });

}


// SIDEBAR BUTTON EVENTS

navLinks.forEach(link => {

    link.addEventListener("click", () => {
        showPage(link.dataset.page);
    });

});


// CONTACT BUTTON

document.querySelectorAll("[data-target]").forEach(button => {

    button.addEventListener("click", () => {
        showPage(button.dataset.target);
    });

});


// CLOSE SIDEBAR WHEN CLICKING OUTSIDE

document.addEventListener("click", event => {

    if (
        sidebar.classList.contains("open") &&
        !sidebar.contains(event.target) &&
        !menuToggle.contains(event.target)
    ) {
        closeSidebar();
    }

});


// ESCAPE KEY SUPPORT

document.addEventListener("keydown", event => {

    if (event.key === "Escape") {
        closeSidebar();
    }

});


// DEFAULT PAGE

showPage("dashboard");
