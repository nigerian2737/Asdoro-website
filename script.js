
// =========================================================
// AS.DORO VENTURES
// MAIN JAVASCRIPT
// =========================================================

document.addEventListener("DOMContentLoaded", function () {

    // =========================
    // 1. MOBILE NAVIGATION
    // =========================

    const menuToggle = document.getElementById("menu-toggle");
    const navigation = document.getElementById("primary-navigation");

    if (menuToggle && navigation) {

        menuToggle.addEventListener("click", function () {

            const isOpen = navigation.classList.toggle("active");

            menuToggle.setAttribute("aria-expanded", String(isOpen));
            menuToggle.setAttribute(
                "aria-label",
                isOpen ? "Close navigation menu" : "Open navigation menu"
            );

            const menuIcon = menuToggle.querySelector("i");

            if (menuIcon) {
                menuIcon.setAttribute(
                    "data-lucide",
                    isOpen ? "x" : "menu"
                );
            }

            refreshIcons();

        });

        // Close menu after selecting a navigation link.

        navigation.querySelectorAll("a").forEach(function (link) {

            link.addEventListener("click", function () {

                navigation.classList.remove("active");

                menuToggle.setAttribute("aria-expanded", "false");
                menuToggle.setAttribute("aria-label", "Open navigation menu");

                const menuIcon = menuToggle.querySelector("i");

                if (menuIcon) {
                    menuIcon.setAttribute("data-lucide", "menu");
                }

                refreshIcons();

            });

        });

    }


    // =========================
    // 2. DARK / LIGHT THEME
    // =========================

    const themeToggle = document.getElementById("theme-toggle");
    const body = document.body;

    function updateThemeIcon() {

        if (!themeToggle) return;

        const icon = themeToggle.querySelector("i");

        if (!icon) return;

        icon.setAttribute(
            "data-lucide",
            body.classList.contains("light-theme") ? "sun" : "moon"
        );

        refreshIcons();

    }

    // Restore previously selected theme.

    const savedTheme = localStorage.getItem("asdoro-theme");

    if (savedTheme === "light") {
        body.classList.add("light-theme");
    }

    updateThemeIcon();

    if (themeToggle) {

        themeToggle.addEventListener("click", function () {

            body.classList.toggle("light-theme");

            const selectedTheme = body.classList.contains("light-theme")
                ? "light"
                : "dark";

            localStorage.setItem("asdoro-theme", selectedTheme);

            updateThemeIcon();

        });

    }


    // =========================
    // 3. CURRENT FOOTER YEAR
    // =========================

    const currentYear = document.getElementById("current-year");

    if (currentYear) {
        currentYear.textContent = new Date().getFullYear();
    }


    // =========================
    // 4. LUCIDE ICONS
    // =========================

    function refreshIcons() {

        if (window.lucide && typeof window.lucide.createIcons === "function") {
            window.lucide.createIcons();
        }

    }

    refreshIcons();


    // =========================
    // 5. CONTACT FORM VALIDATION
    // =========================

    const contactForm = document.getElementById("contact-form");

    if (contactForm) {

        contactForm.addEventListener("submit", function (event) {

            const name = document.getElementById("contact-name");
            const email = document.getElementById("contact-email");
            const subject = document.getElementById("contact-subject");
            const message = document.getElementById("contact-message");

            if (
                !name ||
                !email ||
                !subject ||
                !message ||
                !name.value.trim() ||
                !email.value.trim() ||
                !subject.value.trim() ||
                !message.value.trim()
            ) {

                event.preventDefault();

                alert("Please complete all required fields.");

                return;

            }

            if (!email.checkValidity()) {

                event.preventDefault();

                alert("Please enter a valid email address.");

                email.focus();

                return;

            }

        });

    }


    // =========================
    // 6. CLOSE MENU ON OUTSIDE CLICK
    // =========================

    document.addEventListener("click", function (event) {

        if (!menuToggle || !navigation) return;

        const clickedInsideMenu = navigation.contains(event.target);
        const clickedToggle = menuToggle.contains(event.target);

        if (!clickedInsideMenu && !clickedToggle) {

            navigation.classList.remove("active");

            menuToggle.setAttribute("aria-expanded", "false");
            menuToggle.setAttribute("aria-label", "Open navigation menu");

            const menuIcon = menuToggle.querySelector("i");

            if (menuIcon) {
                menuIcon.setAttribute("data-lucide", "menu");
            }

            refreshIcons();

        }

    });


    // =========================
    // 7. INITIALISE ICONS
    // =========================

    refreshIcons();

});
