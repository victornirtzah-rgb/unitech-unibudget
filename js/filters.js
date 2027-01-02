// Filtrer les transactions par catégorie et par type

function filterTransactions(category = "all", type = "all") {
    let transactions = window.transactionManager.getTransactions();

    // Filtrer par catégorie
    if (category !== "all") {
        transactions = transactions.filter(
            transaction => transaction.category.toLowerCase() === category.toLowerCase()
        );
    }

    // Filtrer par type
    if (type !== "all") {
        transactions = transactions.filter(
            transaction => transaction.type === type
        );
    }

    return transactions;
}

// Afficher les transactions filtrées
function displayTransactions(category = "all", type = "all") {
    const list = document.getElementById("transactions-list");

    if (!list) return;

    const filteredTransactions = filterTransactions(category, type);

    list.innerHTML = "";

    filteredTransactions.forEach(transaction => {
        const item = document.createElement("li");
        item.className = "tx-item";

        const description = document.createElement("span");
        description.textContent = transaction.category;

        const amount = document.createElement("span");
        amount.textContent =
            (transaction.type === "income" ? "+" : "-") +
            transaction.amount.toFixed(2).replace(".", ",");

        const date = document.createElement("span");
        date.textContent = transaction.date;

        const deleteButton = document.createElement("button");
        deleteButton.textContent = "Supprimer";
        deleteButton.type = "button";

        deleteButton.addEventListener("click", () => {
            window.transactionManager.deleteTransaction(transaction.id);
            displayTransactions(category, type);
        });

        item.append(description, amount, date, deleteButton);
        list.appendChild(item);
    });
}

// Rendre les fonctions accessibles aux autres scripts
window.transactionFilters = {
    filterTransactions,
    displayTransactions
};