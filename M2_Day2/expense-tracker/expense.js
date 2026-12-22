const KEY = "exp";

export function loadExpenses() {

    const savedExp = localStorage.getItem(KEY);

    return savedExp ? JSON.parse(savedExp) : [];

}

export function saveExpenses(exp) {

    localStorage.setItem(KEY, JSON.stringify(exp));

}


export function addExpense(exp, description, amt, cat) {

    if (description.trim() === "") {
        throw new Error("Description cannot be empty");
    }

    if (!Number.isFinite(amt) || amt <= 0) {
        throw new Error("Amount must be greater than zero");
    }

    const newExp = {
        id: crypto.randomUUID(),
        description: description.trim(),
        amount: amt,
        category: cat
    };

    return [...exp, newExp];

}

export function deleteExpense(exp, id) {

    return exp.filter(item => item.id !== id);

}

export function calculateTotal(exp) {

    return exp.reduce((total, item) => total + item.amount, 0);

}
