// Stockage temporaire des transactions
let transactions = [];

// Récupérer toutes les transactions
function getTransactions() {
    return [...transactions];
}

// Ajouter une transaction
function addTransaction(transaction) {
    const { type, category, amount, date } = transaction;

    // Vérification des champs
    if (!type || !category || !amount || !date) {
        alert("Veuillez remplir tous les champs.");
        return false;
    }

    // Vérification du montant
    const numericAmount = Number(amount);

    if (!Number.isFinite(numericAmount) || numericAmount <= 0) {
        alert("Le montant doit être supérieur à zéro.");
        return false;
    }

    if (!["income", "expense"].includes(type)) {
        alert("Type de transaction invalide.");
        return false;
    }

    const newTransaction = {
        id: Date.now(),
        type,
        category: category.trim(),
        amount: numericAmount,
        date
    };

    transactions.push(newTransaction);

    updateDashboard();

    return true;
}

// Supprimer une transaction
function deleteTransaction(id) {
    transactions = transactions.filter(
        transaction => transaction.id !== Number(id)
    );

    updateDashboard();
}

// Calculer les revenus, dépenses et solde
function updateDashboard() {
    const totalIncome = transactions
        .filter(transaction => transaction.type === "income")
        .reduce((total, transaction) => total + transaction.amount, 0);

    const totalExpenses = transactions
        .filter(transaction => transaction.type === "expense")
        .reduce((total, transaction) => total + transaction.amount, 0);

    const balance = totalIncome - totalExpenses;

    document.getElementById("income-value").textContent =
        totalIncome.toFixed(2).replace(".", ",");

    document.getElementById("expense-value").textContent =
        totalExpenses.toFixed(2).replace(".", ",");

    document.getElementById("balance-value").textContent =
        balance.toFixed(2).replace(".", ",");
}

// Exporter les fonctions pour les autres modules
window.transactionManager = {
    getTransactions,
    addTransaction,
    deleteTransaction,
    updateDashboard
};