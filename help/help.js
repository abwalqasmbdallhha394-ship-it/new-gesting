document.addEventListener("DOMContentLoaded", () => {
    const faqTriggers = document.querySelectorAll(".faq-trigger");
    const searchInput = document.getElementById("helpSearch");
    const topicCards = document.querySelectorAll(".topic-card");

    // 1. Smooth FAQ Accordion Panel Handling Mechanism
    faqTriggers.forEach(trigger => {
        trigger.addEventListener("click", () => {
            const parentItem = trigger.parentElement;
            const contentPanel = trigger.nextElementSibling;
            const isOpen = parentItem.classList.contains("open");

            // Close other currently expanded items for accordion clarity
            document.querySelectorAll(".faq-item").forEach(item => {
                if (item !== parentItem) {
                    item.classList.remove("open");
                    item.querySelector(".faq-panel").style.maxHeight = null;
                }
            });

            // Toggle active tracking classes on current target element
            if (!isOpen) {
                parentItem.classList.add("open");
                // Render true dynamic content height metric for explicit target translation
                contentPanel.style.maxHeight = contentPanel.scrollHeight + "px";
            } else {
                parentItem.classList.remove("open");
                contentPanel.style.maxHeight = null;
            }
        });
    });

    // 2. Fundamental Client Side Filter Utility (Search Input Highlight effect)
    searchInput.addEventListener("input", (e) => {
        const query = e.target.value.toLowerCase().trim();

        topicCards.forEach(card => {
            const headingText = card.querySelector("h3").textContent.toLowerCase();
            const descriptionText = card.querySelector("p").textContent.toLowerCase();

            if (headingText.includes(query) || descriptionText.includes(query)) {
                card.style.display = "block";
                card.style.opacity = "1";
            } else {
                card.style.opacity = "0.2"; // Fades unaligned entries to keep clean theme look
            }
        });
    });
});