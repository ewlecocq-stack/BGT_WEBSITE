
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


// =========================
// CALCUL DU PRIX
// =========================

function updateTotal() {

    const selectedProduct = productSelect.value;
    const quantity = Math.max(1, Number(quantityInput.value) || 1);

    const isSweat = selectedProduct === "SWEAT BGT ESPORT";
    const hasName = customNameInput.value.trim().length > 0;

    personalizationBox.style.display = isSweat ? "none" : "block";

    let unitPrice = prices[selectedProduct];

    if (!isSweat && hasName) {
        unitPrice = 40;
    }

    const total = unitPrice * quantity;

    totalDisplay.textContent = `${total} €`;

    return {
        unitPrice,
        total,
        quantity
    };
}


// =========================
// MISE À JOUR DU PRIX
// =========================

productSelect.addEventListener("change", updateTotal);

quantityInput.addEventListener("input", updateTotal);

customNameInput.addEventListener("input", updateTotal);


// =========================
// BOUTONS COMMANDER
// =========================

document.querySelectorAll(".product-link").forEach(button => {

    button.addEventListener("click", () => {

        const selectedProduct = button.dataset.product;

        productSelect.value = selectedProduct;

        updateTotal();

    });

});


// =========================
// ENVOI DE LA COMMANDE
// =========================

orderForm.addEventListener("submit", function(event) {

    event.preventDefault();

    const customerName =
        document.getElementById("customerName").value.trim();

    const customerEmail =
        document.getElementById("customerEmail").value.trim();

    const selectedProduct = productSelect.value;

    const size = document.getElementById("size").value;

    const comment =
        document.getElementById("orderComment").value.trim();

    const customName = customNameInput.value.trim();

    const result = updateTotal();

    const personalization =
        selectedProduct === "SWEAT BGT ESPORT"
            ? "Non applicable"
            : customName || "Sans personnalisation";


    // Création de la commande
    const orderDetails = `
NOUVELLE COMMANDE — BGT OFFICIAL

--------------------------------

CLIENT

Nom : ${customerName}
E-mail : ${customerEmail}

--------------------------------

COMMANDE

Produit : ${selectedProduct}
Taille : ${size}
Quantité : ${result.quantity}
Personnalisation : ${personalization}

--------------------------------

PRIX

Prix unitaire : ${result.unitPrice} €
TOTAL ESTIMÉ : ${result.total} €

--------------------------------

COMMENTAIRE

${comment || "Aucun commentaire"}

--------------------------------

Commande à confirmer avec le client.
    `;


    const subject = encodeURIComponent(
        `Commande BGT OFFICIAL - ${customerName}`
    );

    const body = encodeURIComponent(orderDetails);


    // Les deux adresses de réception
    const recipient = "ew.lecocq@gmail.com";

    const copyRecipient = "loupbelet@hotmail.com";


    // Préparation du mail
    const mailto =
        `mailto:${recipient}` +
        `?cc=${copyRecipient}` +
        `&subject=${subject}` +
        `&body=${body}`;


    // Ouverture de la messagerie
    window.location.href = mailto;

});


// =========================
// INITIALISATION
// =========================

updateTotal();
