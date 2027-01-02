// Stockage temporaire des transactions
let transactions = [];

// Récupérer toutes les transactions
function getTransactions() {
    return [...transactions];
}

// Ajouter une transaction
function addTransaction(transaction) {
    const { type, title, category, amount, date } = transaction;

    // Vérifier les champs
    if (!type || !title.trim() || !category.trim() || amount === "" || !date) {
        alert("Veuillez remplir tous les champs.");
        return false;
    }

    // Vérifier le montant
    const numericAmount = Number(amount);

    if (!Number.isFinite(numericAmount) || numericAmount <= 0) {
        alert("Le montant doit être supérieur à zéro.");
        return false;
    }

    // Vérifier le type
    if (!["income", "expense"].includes(type)) {
        alert("Type de transaction invalide.");
        return false;
    }

    // Créer la transaction
    const newTransaction = {
        id: Date.now(),
        type: type,
        title: title.trim(),
        category: category.trim(),
        amount: numericAmount,
        date: date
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

// Exporter les fonctions
window.transactionManager = {
    getTransactions: getTransactions,
    addTransaction: addTransaction,
    deleteTransaction: deleteTransaction,
    updateDashboard: updateDashboard
};