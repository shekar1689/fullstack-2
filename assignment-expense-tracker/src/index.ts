import { Expense } from "./models/Expense";
import { getExpenses, addExpense } from "./services/expenseService";
import { saveExpensesToLocal } from "./utils/storage";

let allExpenses: Expense[] = [];

export function renderExpenses(expenses: Expense[]): void {
  const tableBody = document.querySelector("#expense-table tbody")!;
  tableBody.innerHTML = expenses
    .map(
      (expense) => `
    <tr>
      <td>${expense.amount}</td>
      <td>${expense.category}</td>
      <td>${expense.date}</td>
      <td>${expense.description}</td>
    </tr>`
    )
    .join("");
}

export async function loadExpenses() {
  // console.log("Loading expenses...");
  try {
    const response = await fetch("http://localhost:3001/expenses");
    if (!response.ok) {
      throw new Error(`HTTP error! Status: ${response.status}`);
    }

    const expenses = await response.json();
    // console.log("Fetched expenses:", expenses); // Debugging
    allExpenses = expenses;
    saveExpensesToLocal(expenses);
    renderExpenses(expenses);
  } catch (error) {
    console.error("Error fetching expenses:", error);
  }
}

function filterExpenses(category: string) {
  // console.log(4444444, "filter expenses", category, allExpenses);
  allExpenses = JSON.parse(localStorage.getItem("expenses") || "[]");
  if (category === "All") {
    renderExpenses(allExpenses);
  } else {
    const filteredExpenses = allExpenses.filter(
      (expense) => expense.category === category
    );
    // console.log(5555555, "filtered expenses", filteredExpenses);
    allExpenses = filteredExpenses;
    renderExpenses(filteredExpenses);
  }
}

function sortExpenses(criteria: string) {
  const sortedExpenses = [...allExpenses].sort((a, b) => {
    if (criteria === "date") {
      return new Date(a.date).getTime() - new Date(b.date).getTime();
    } else if (criteria === "amount") {
      return a.amount - b.amount;
    }
    return 0;
  });
  renderExpenses(sortedExpenses);
}

loadExpenses();

document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("expense-form") as HTMLFormElement;
  const amountInput = document.getElementById("amount") as HTMLInputElement;
  const dateInput = document.getElementById("date") as HTMLInputElement;
  const descriptionInput = document.getElementById(
    "description"
  ) as HTMLInputElement;

  const categorySelect = document.getElementById(
    "category"
  ) as HTMLSelectElement;
  const expenseTable = document.getElementById(
    "expense-table"
  ) as HTMLTableElement;
  const filterCategorySelect = document.getElementById(
    "filter-category"
  ) as HTMLSelectElement;
  const sortBySelect = document.getElementById("sort-by") as HTMLSelectElement;

  if (
    !form ||
    !amountInput ||
    !dateInput ||
    !descriptionInput ||
    !categorySelect ||
    !expenseTable ||
    !filterCategorySelect ||
    !sortBySelect
  ) {
    console.error("One or more elements not found in the DOM");
    return;
  }

  form.addEventListener("submit", async (event) => {
    event.preventDefault();

    const amount = parseFloat(amountInput.value);
    const date = dateInput.value;
    const description = descriptionInput.value;
    const category = categorySelect.value;

    if (!amount || !date || !description || !category) {
      alert("All fields are required!");
      return;
    }

    const newExpense: Expense = {
      id: Date.now(),
      amount,
      date,
      description,
      category,
    };

    try {
      await addExpense(newExpense);
      // saveExpensesToLocal(newExpense);
      alert("Expense added successfully!");
      loadExpenses();
      form.reset();
    } catch (error) {
      console.error("Error adding expense:", error);
    }
  });

  filterCategorySelect.addEventListener("change", (event) => {
    const selectedCategory = (event.target as HTMLSelectElement).value;
    filterExpenses(selectedCategory);
  });

  sortBySelect.addEventListener("change", (event) => {
    const selectedCriteria = (event.target as HTMLSelectElement).value;
    sortExpenses(selectedCriteria);
  });
});
