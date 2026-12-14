document.addEventListener("DOMContentLoaded", () => {
    const productSelect = document.getElementById("product");
    const quantityInput = document.getElementById("quantity");
    const customNameInput = document.getElementById("customName");
    const personalizationBox = document.getElementById("personalizationBox");
    const totalDisplay = document.getElementById("orderTotal");
    const totalInput = document.getElementById("orderTotalValue");

    const prices = {
        "EWDU77": 35,
        "SHADOW": 35,
        "BGT ORIGINAL": 35,
        "LE MEC FR": 35,
        "SWEAT BGT ESPORT": 30
    };

    function updateTotal() {
        const product = productSelect.value;
        const quantity = Math.min(20, Math.max(1, Number(quantityInput.value) || 1));
        const isSweat = product === "SWEAT BGT ESPORT";
        const hasName = customNameInput.value.trim().length > 0;

        personalizationBox.style.display = isSweat ? "none" : "block";

        let unitPrice = prices[product] || 0;
        if (!isSweat && hasName) {
            unitPrice = 40;
        }

        const total = unitPrice * quantity;
        totalDisplay.textContent = `${total} €`;
        totalInput.value = `${total} €`;
    }

    productSelect.addEventListener("change", updateTotal);
    quantityInput.addEventListener("input", updateTotal);
    customNameInput.addEventListener("input", updateTotal);

    document.querySelectorAll(".product-link").forEach(button => {
        button.addEventListener("click", () => {
            const selectedProduct = button.dataset.product;
            if (prices[selectedProduct] !== undefined) {
                productSelect.value = selectedProduct;
                updateTotal();
            }
        });
    });

    updateTotal();
});
