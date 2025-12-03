import { Expense } from "../models/Expense";

const STORAGE_KEY = "expenses";

export function saveExpensesToLocal(expenses: Expense[]): void {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(expenses));
}

export function getExpensesFromLocal(): Expense[] {
  const data = localStorage.getItem(STORAGE_KEY);
  return data ? JSON.parse(data) : [];
}
