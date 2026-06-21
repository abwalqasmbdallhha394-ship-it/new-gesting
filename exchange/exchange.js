document.addEventListener("DOMContentLoaded", () => {
    // Mock Exchange Rates mapping system
    const rates = {
        USD: { BTC: 0.000015, ETH: 0.00028, SOL: 0.0069 },
        EUR: { BTC: 0.000016, ETH: 0.00031, SOL: 0.0074 },
        GBP: { BTC: 0.000019, ETH: 0.00036, SOL: 0.0087 }
    };

    const tabButtons = document.querySelectorAll(".tab-btn");
    const inputLabel = document.getElementById("inputLabel");
    const outputLabel = document.getElementById("outputLabel");
    const spendAmount = document.getElementById("spendAmount");
    const receiveAmount = document.getElementById("receiveAmount");
    const spendCurrency = document.getElementById("spendCurrency");
    const receiveCurrency = document.getElementById("receiveCurrency");
    const liveRateText = document.getElementById("liveRateText");
    const submitTransaction = document.getElementById("submitTransaction");

    // 1. Toggling Active Tabs (Buy vs Sell Layout logic text updates)
    tabButtons.forEach(button => {
        button.addEventListener("click", () => {
            tabButtons.forEach(btn => btn.classList.remove("active"));
            button.classList.add("active");

            const mode = button.getAttribute("data-tab");
            if (mode === "buy") {
                inputLabel.textContent = "You Pay";
                outputLabel.textContent = "You Receive";
                submitTransaction.style.backgroundColor = "var(--accent-color)";
                submitTransaction.textContent = "Preview Transaction";
            } else {
                inputLabel.textContent = "You Give Asset";
                outputLabel.textContent = "You Cash Out Estimation";
                submitTransaction.style.backgroundColor = "#10b981"; // Fresh green shade for sell
                submitTransaction.textContent = "Process Sell Order";
            }
            calculateConversion();
        });
    });

    // 2. Main conversion processing calculations engine
    function calculateConversion() {
        const amount = parseFloat(spendAmount.value);
        const fromCrypto = spendCurrency.value;
        const toCrypto = receiveCurrency.value;

        // Validating basic numeric state boundaries
        if (isNaN(amount) || amount <= 0) {
            receiveAmount.value = "";
            return;
        }

        // Fetching cross conversion rates from target object definitions
        if (rates[fromCrypto] && rates[fromCrypto][toCrypto]) {
            const conversionFactor = rates[fromCrypto][toCrypto];
            const outputValue = amount * conversionFactor;

            // Render outputs safely
            receiveAmount.value = outputValue.toFixed(6);
            liveRateText.textContent = `1 ${fromCrypto} ≈ ${conversionFactor} ${toCrypto}`;
        } else {
            // Error safety fallback if configurations get switched incorrectly
            receiveAmount.value = (amount * 0.5).toFixed(2);
            liveRateText.textContent = "Rate parsing unavailable";
        }
    }

    // 3. Register Event Listeners across the controls
    spendAmount.addEventListener("input", calculateConversion);
    spendCurrency.addEventListener("change", calculateConversion);
    receiveCurrency.addEventListener("change", calculateConversion);

    // Initial load execution step
    calculateConversion();
});