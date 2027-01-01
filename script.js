
// =========================================================
// AS.DORO VENTURES
// MAIN JAVASCRIPT
// Technology • Cybersecurity • Digital Solutions
// =========================================================

document.addEventListener("DOMContentLoaded", function () {

    // =========================
    // 1. ELEMENT REFERENCES
    // =========================

    const body = document.body;

    const menuToggle = document.getElementById("menu-toggle");
    const navigation = document.getElementById("primary-navigation");

    const themeToggle = document.getElementById("theme-toggle");

    const currentYear = document.getElementById("current-year");

    const contactForm = document.getElementById("contact-form");


    // =========================
    // 2. LUCIDE ICONS
    // =========================

    function refreshIcons() {

        if (
            window.lucide &&
            typeof window.lucide.createIcons === "function"
        ) {
            window.lucide.createIcons();
        }

    }

    refreshIcons();


    // =========================
    // 3. MOBILE NAVIGATION
    // =========================

    function closeNavigation() {

        if (!menuToggle || !navigation) return;

        navigation.classList.remove("active");

        menuToggle.setAttribute("aria-expanded", "false");

        menuToggle.setAttribute(
            "aria-label",
            "Open navigation menu"
        );

        const menuIcon = menuToggle.querySelector("i");

        if (menuIcon) {
            menuIcon.setAttribute("data-lucide", "menu");
        }

        refreshIcons();

    }


    function openNavigation() {

        if (!menuToggle || !navigation) return;

        navigation.classList.add("active");

        menuToggle.setAttribute("aria-expanded", "true");

        menuToggle.setAttribute(
            "aria-label",
            "Close navigation menu"
        );

        const menuIcon = menuToggle.querySelector("i");

        if (menuIcon) {
            menuIcon.setAttribute("data-lucide", "x");
        }

        refreshIcons();

    }


    if (menuToggle && navigation) {

        menuToggle.addEventListener("click", function () {

            const isOpen = navigation.classList.contains("active");

            if (isOpen) {
                closeNavigation();
            } else {
                openNavigation();
            }

        });


        // Close after selecting a navigation link.

        navigation.querySelectorAll("a").forEach(function (link) {

            link.addEventListener("click", closeNavigation);

        });


        // Close when clicking outside the navigation.

        document.addEventListener("click", function (event) {

            const clickedInsideMenu =
                navigation.contains(event.target);

            const clickedToggle =
                menuToggle.contains(event.target);

            if (!clickedInsideMenu && !clickedToggle) {
                closeNavigation();
            }

        });


        // Close with Escape key.

        document.addEventListener("keydown", function (event) {

            if (event.key === "Escape") {

                closeNavigation();

                menuToggle.focus();

            }

        });

    }


    // =========================
    // 4. DARK / LIGHT THEME
    // =========================

    function getSavedTheme() {

        try {

            return localStorage.getItem("asdoro-theme");

        } catch (error) {

            return null;

        }

    }


    function saveTheme(theme) {

        try {

            localStorage.setItem("asdoro-theme", theme);

        } catch (error) {

            // Theme still works for the current page
            // even if browser storage is unavailable.

        }

    }


    function updateThemeIcon() {

        if (!themeToggle) return;

        const icon = themeToggle.querySelector("i");

        if (!icon) return;

        const isLight =
            body.classList.contains("light-theme");

        icon.setAttribute(
            "data-lucide",
            isLight ? "sun" : "moon"
        );

        themeToggle.setAttribute(
            "aria-label",
            isLight ? "Switch to dark theme" : "Switch to light theme"
        );

        refreshIcons();

    }


    // Restore saved theme.

    const savedTheme = getSavedTheme();

    if (savedTheme === "light") {

        body.classList.add("light-theme");

    } else {

        body.classList.remove("light-theme");

    }


    updateThemeIcon();


    if (themeToggle) {

        themeToggle.addEventListener("click", function () {

            body.classList.toggle("light-theme");

            const selectedTheme =
                body.classList.contains("light-theme")
                    ? "light"
                    : "dark";

            saveTheme(selectedTheme);

            updateThemeIcon();

        });

    }


    // =========================
    // 5. AUTOMATIC FOOTER YEAR
    // =========================

    if (currentYear) {

        currentYear.textContent =
            new Date().getFullYear();

    }


    // =========================
    // 6. CONTACT FORM VALIDATION
    // =========================

    if (contactForm) {

        contactForm.addEventListener("submit", function (event) {

            const name =
                document.getElementById("contact-name");

            const email =
                document.getElementById("contact-email");

            const subject =
                document.getElementById("contact-subject");

            const message =
                document.getElementById("contact-message");


            // Check required fields.

            if (
                !name ||
                !email ||
                !subject ||
                !message
            ) {

                event.preventDefault();

                alert(
                    "The contact form is not configured correctly. Please try again later."
                );

                return;

            }


            if (
                !name.value.trim() ||
                !email.value.trim() ||
                !subject.value.trim() ||
                !message.value.trim()
            ) {

                event.preventDefault();

                alert(
                    "Please complete all required fields."
                );

                return;

            }


            // Validate email address.

            if (!email.checkValidity()) {

                event.preventDefault();

                alert(
                    "Please enter a valid email address."
                );

                email.focus();

                return;

            }

        });

    }


    // =========================
    // 7. RESPONSIVE MENU RESET
    // =========================

    window.addEventListener("resize", function () {

        if (window.innerWidth > 768) {

            closeNavigation();

        }

    });


    // =========================
    // 8. FINAL ICON INITIALISATION
    // =========================

    refreshIcons();

});
