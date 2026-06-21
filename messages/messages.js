document.addEventListener("DOMContentLoaded", () => {
    const chatForm = document.getElementById("chatForm");
    const messageInput = document.getElementById("messageInput");
    const messageArea = document.getElementById("messageArea");

    // Automatically scroll to the bottom of the message area on load
    scrollToBottom();

    // Handle sending message
    chatForm.addEventListener("submit", (e) => {
        e.preventDefault();

        const messageText = messageInput.value.trim();

        if (messageText !== "") {
            // Get current time formatted (e.g., 10:45 AM)
            const now = new Date();
            let hours = now.getHours();
            const minutes = now.getMinutes().toString().padStart(2, '0');
            const ampm = hours >= 12 ? 'PM' : 'AM';
            hours = hours % 12;
            hours = hours ? hours : 12; // Handle midnight/noon
            const timeString = `${hours}:${minutes} ${ampm}`;

            // Create sent message HTML elements
            const messageDiv = document.createElement("div");
            messageDiv.classList.add("message", "sent");

            messageDiv.innerHTML = `
                <div class="bubble">
                    ${escapeHTML(messageText)}
                    <span class="msg-time">${timeString}</span>
                </div>
            `;

            // Append to chat window
            messageArea.appendChild(messageDiv);

            // Clear input and refocus
            messageInput.value = "";
            messageInput.focus();

            // Auto scroll down to view the new message
            scrollToBottom();
        }
    });

    function scrollToBottom() {
        messageArea.scrollTop = messageArea.scrollHeight;
    }

    // Simple security helper to sanitize user input and prevent XSS injections
    function escapeHTML(str) {
        return str.replace(/[&<>'"]/g,
            tag => ({
                '&': '&amp;',
                '<': '&lt;',
                '>': '&gt;',
                "'": '&#39;',
                '"': '&quot;'
            }[tag] || tag)
        );
    }
});