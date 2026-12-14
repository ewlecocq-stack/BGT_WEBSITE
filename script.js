
document.addEventListener("DOMContentLoaded", () => {
    const productSelect = document.getElementById("product");
    const quantityInput = document.getElementById("quantity");
    const customNameInput = document.getElementById("customName");
    const personalizationBox = document.getElementById("personalizationBox");
    const totalDisplay = document.getElementById("orderTotal");
    const orderForm = document.getElementById("orderForm");

    const prices = {
        "EWDU77": 35,
        "SHADOW": 35,
        "BGT ORIGINAL": 35,
        "LE MEC FR": 35,
        "SWEAT BGT ESPORT": 30
    };

    // Vérification des éléments HTML
    if (!productSelect || !quantityInput || !customNameInput ||
        !personalizationBox || !totalDisplay || !orderForm) {
        console.error("BGT : un élément du formulaire est introuvable.");
        return;
    }

    function updateTotal() {
        const product = productSelect.value;
        const quantity = Math.max(1, Number(quantityInput.value) || 1);
        const isSweat = product === "SWEAT BGT ESPORT";
        const hasName = customNameInput.value.trim().length > 0;

        personalizationBox.style.display = isSweat ? "none" : "block";

        let unitPrice = prices[product];

        if (unitPrice === undefined) {
            unitPrice = 0;
        }

        if (!isSweat && hasName) {
            unitPrice = 40;
        }

        const total = unitPrice * quantity;
        totalDisplay.textContent = `${total} €`;

        return { unitPrice, total, quantity };
    }

    productSelect.addEventListener("change", updateTotal);
    quantityInput.addEventListener("input", updateTotal);
    customNameInput.addEventListener("input", updateTotal);

    document.querySelectorAll(".product-link").forEach(button => {
        button.addEventListener("click", () => {
            productSelect.value = button.dataset.product;
            updateTotal();
            document.getElementById("orderForm").scrollIntoView({
                behavior: "smooth"
            });
        });
    });

    orderForm.addEventListener("submit", event => {
        event.preventDefault();

        if (!orderForm.reportValidity()) return;

        const customerName = document.getElementById("customerName").value.trim();
        const customerEmail = document.getElementById("customerEmail").value.trim();
        const size = document.getElementById("size").value;
        const comment = document.getElementById("orderComment").value.trim();
        const customName = customNameInput.value.trim();

        const result = updateTotal();

        if (!prices[productSelect.value]) {
            alert("Choisis un produit valide.");
            return;
        }

        const personalization =
            productSelect.value === "SWEAT BGT ESPORT"
                ? "Non applicable"
                : customName || "Sans personnalisation";

        const orderDetails = `
NOUVELLE COMMANDE - BGT OFFICIAL

CLIENT
Nom : ${customerName}
E-mail : ${customerEmail}

COMMANDE
Produit : ${productSelect.value}
Taille : ${size}
Quantité : ${result.quantity}
Personnalisation : ${personalization}

PRIX
Prix unitaire : ${result.unitPrice} €
TOTAL : ${result.total} €

COMMENTAIRE
${comment || "Aucun commentaire"}

Commande à confirmer avec le client.
`;

        const subject = encodeURIComponent(
            `Commande BGT OFFICIAL - ${customerName}`
        );

        const body = encodeURIComponent(orderDetails);

        const mailto =
            `mailto:ew.lecocq@gmail.com` +
            `?cc=loupbelet@hotmail.com` +
            `&subject=${subject}` +
            `&body=${body}`;

        window.location.assign(mailto);
    });

    updateTotal();
});
