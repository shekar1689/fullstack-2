import { Expense } from "../models/Expense";

const API_URL = "http://localhost:3001/expenses";

export async function getExpenses(): Promise<Expense[]> {
  const response = await fetch(API_URL);
  return response.json();
}

export async function addExpense(expense: Omit<Expense, "id">): Promise<void> {
  try {
    const response = await fetch("http://localhost:3001/expenses", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(expense),
    });

    if (!response.ok) {
      throw new Error(`HTTP error! Status: ${response.status}`);
    }

    console.log("Expense added successfully");
  } catch (error) {
    console.error("Error adding expense:", error);
  }
}
