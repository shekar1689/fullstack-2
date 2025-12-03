import { Expense } from "../models/Expense";

export function renderExpenses(expenses: Expense[]): void {
  const tableBody = document.querySelector("#expense-table tbody")!;
  tableBody.innerHTML = "";

  expenses.forEach((expense) => {
    const row = document.createElement("tr");

    row.innerHTML = `
        <td>${expense.amount}</td>
        <td>${expense.category}</td>
        <td>${expense.date}</td>
        <td>${expense.description}</td>
      `;

    tableBody.appendChild(row);
  });
}
