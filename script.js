
document.addEventListener("DOMContentLoaded", () => {

    const productSelect = document.getElementById("product");
    const quantityInput = document.getElementById("quantity");
    const customNameInput = document.getElementById("customName");

    const personalizationBox = document.getElementById("personalizationBox");
    const sizeBox = document.getElementById("sizeBox");
    const sizeSelect = document.getElementById("size");

    const totalDisplay = document.getElementById("orderTotal");
    const totalInput = document.getElementById("orderTotalValue");

    const prices = {
        "EWDU77": 35,
        "SHADOW": 35,
        "BGT ORIGINAL": 35,
        "LE MEC FR": 35,
        "SWEAT BGT ESPORT": 25,
        "MANETTE PS5": 27
    };

    const jerseys = [
        "EWDU77",
        "SHADOW",
        "BGT ORIGINAL",
        "LE MEC FR"
    ];

    function updateTotal() {

        const product = productSelect.value;
        const quantity = Math.min(20, Math.max(1, Number(quantityInput.value) || 1));

        const isJersey = jerseys.includes(product);
        const isController = product === "MANETTE PS5";

        // Affichage des options
        personalizationBox.style.display = isJersey ? "block" : "none";
        sizeBox.style.display = isController ? "none" : "block";

        // La taille est obligatoire uniquement pour les maillots et le sweat
        sizeSelect.required = !isController;

        // Effacer les anciennes valeurs inutiles
        if (!isJersey) {
            customNameInput.value = "";
        }

        if (isController) {
            sizeSelect.value = "";
        }

        // Calcul du prix
        let unitPrice = prices[product] || 0;

        if (isJersey && customNameInput.value.trim() !== "") {
            unitPrice = 40;
        }

        const total = unitPrice * quantity;

        totalDisplay.textContent = `${total} €`;
        totalInput.value = `${total} €`;
    }

    productSelect.addEventListener("change", updateTotal);
    quantityInput.addEventListener("input", updateTotal);
    customNameInput.addEventListener("input", updateTotal);

    // Sélection automatique depuis les fiches produits
    document.querySelectorAll(".product-link").forEach(button => {

        button.addEventListener("click", () => {

            const selectedProduct = button.dataset.product;

            if (prices[selectedProduct] !== undefined) {
                productSelect.value = selectedProduct;
                customNameInput.value = "";

                updateTotal();
            }

        });

    });

    updateTotal();

});
