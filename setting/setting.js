document.addEventListener("DOMContentLoaded", () => {
    const navItems = document.querySelectorAll(".nav-item");
    const sections = document.querySelectorAll(".settings-section");
    const settingsForm = document.getElementById("settingsForm");

    // 1. Sidebar Panel tab switching router logic
    navItems.forEach(item => {
        item.addEventListener("click", () => {
            // Remove active markers from all controls
            navItems.forEach(nav => nav.classList.remove("active"));
            sections.forEach(sec => sec.classList.remove("active"));

            // Inject active states onto focused targets
            item.classList.add("active");
            const targetSectionId = item.getAttribute("data-section");
            document.getElementById(targetSectionId).classList.add("active");
        });
    });

    // 2. Submission handling intercept mock execution logic
    settingsForm.addEventListener("submit", (e) => {
        e.preventDefault();

        // Collect dummy value state confirmation example
        const profileName = document.getElementById("username").value;

        // Simulating immediate storage confirmation actions cleanly
        alert(`Success! Modifications for "${profileName}" have been safely saved.`);
    });
});