import {
    loadExpenses,
    saveExpenses,
    addExpense,
    deleteExpense,
    calculateTotal
} from "./expense.js";

let exp = loadExpenses();

const form = document.querySelector("#expense-form");
const desc = document.querySelector("#description");
const amt = document.querySelector("#amount");
const cat = document.querySelector("#category");
const list = document.querySelector("#expense-list");
const total = document.querySelector("#total");
const filter = document.querySelector("#filter");

function displayExpenses() {

    list.innerHTML = "";

    const selectedCat = filter.value;

    const filteredExp = selectedCat === "All" ? exp: exp.filter(item => item.category === selectedCat);

    filteredExp.forEach(item => {

        const li = document.createElement("li");

        const details = document.createElement("span");

        details.textContent =
            `${item.description} - ₹${item.amount.toFixed(2)} (${item.category})`;

        const deleteBtn = document.createElement("button");

        deleteBtn.textContent = "Delete";
        deleteBtn.classList.add("delete-btn");

        deleteBtn.addEventListener("click", () => {

            exp = deleteExpense(exp, item.id);

            saveExpenses(exp);

            displayExpenses();

        });

        li.appendChild(details);
        li.appendChild(deleteBtn);

        list.appendChild(li);

    });

    const sum = calculateTotal(exp);

    total.textContent = sum.toFixed(2);

}


form.addEventListener("submit", event => {

    event.preventDefault();

    const description = desc.value;
    const amount = Number(amt.value);
    const category = cat.value;

    try {

        if (category === "") {
            throw new Error("Please select a category");
        }

        exp = addExpense(exp, description, amount, category);

        saveExpenses(exp);

        form.reset();

        displayExpenses();

    }
    catch (error) {

        alert(error.message);

    }

});


filter.addEventListener("change", displayExpenses);

displayExpenses();
