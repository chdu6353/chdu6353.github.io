
/* ========================================
   SHARED WEBSITE NAVIGATION
======================================== */

const dropdowns = document.querySelectorAll(
    ".main-nav .nav-dropdown"
);

function closeDropdown(dropdown) {
    dropdown.classList.remove("is-open");

    const toggle = dropdown.querySelector(
        ".nav-dropdown-toggle"
    );

    if (toggle) {
        toggle.setAttribute("aria-expanded", "false");
    }
}

dropdowns.forEach((dropdown) => {

    const toggle = dropdown.querySelector(
        ".nav-dropdown-toggle"
    );

    if (!toggle) return;

    // Open and close dropdowns
    toggle.addEventListener("click", () => {

        const wasOpen = dropdown.classList.contains("is-open");

        dropdowns.forEach(closeDropdown);

        if (!wasOpen) {
            dropdown.classList.add("is-open");
            toggle.setAttribute("aria-expanded", "true");
        }
    });

    // Close when keyboard focus leaves the dropdown
    dropdown.addEventListener("focusout", (event) => {

        if (!dropdown.contains(event.relatedTarget)) {
            closeDropdown(dropdown);
        }
    });
});

// Close when clicking outside
document.addEventListener("click", (event) => {

    dropdowns.forEach((dropdown) => {

        if (!dropdown.contains(event.target)) {
            closeDropdown(dropdown);
        }
    });
});

// Close with Escape and restore keyboard focus
document.addEventListener("keydown", (event) => {

    if (event.key === "Escape") {

        dropdowns.forEach((dropdown) => {

            if (dropdown.classList.contains("is-open")) {

                closeDropdown(dropdown);

                dropdown
                    .querySelector(".nav-dropdown-toggle")
                    ?.focus();
            }
        });
    }
});
