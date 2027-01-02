document.addEventListener("DOMContentLoaded", () => {
    const form = document.getElementById("transaction-form");

    if (!form) return;

    form.addEventListener("submit", (event) => {
        event.preventDefault();

        const transaction = {
            type: document.getElementById("tx-type").value,
            title: document.getElementById("tx-title").value,
            category: document.getElementById("tx-category").value,
            amount: document.getElementById("tx-amount").value,
            date: document.getElementById("tx-date").value
        };

        const success = window.transactionManager.addTransaction(transaction);

        if (success) {
            form.reset();
            window.transactionFilters.displayTransactions();
        }
    });

    window.transactionManager.updateDashboard();
    window.transactionFilters.displayTransactions();
});