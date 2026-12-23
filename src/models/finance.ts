import { create } from "zustand";
import { persist } from "zustand/middleware";
export const euro = (v: number) =>
  (v / 100).toLocaleString("fr-FR", {
    style: "currency",
    currency: "EUR",
    minimumFractionDigits: v % 100 ? 2 : 0,
  });
export const plans = ["Essential", "Premium", "Family"];
export const categories = ["Logement", "Courses", "Transport", "Loisirs"];
export type Entry = {
  name: string;
  amount: number;
  category: string;
  person: string;
  date: string;
};
export const today = () => new Date().toLocaleDateString("sv-SE");
const initial = {
  plan: 0,
  budget: 250000,
  goal: 300000,
  saved: 240000,
  entries: [
    { name: "Salaire", amount: 380000, category: "Revenu" },
    { name: "Loyer", amount: -125000, category: "Logement" },
    { name: "Marché", amount: -32000, category: "Courses" },
    { name: "Train", amount: -18000, category: "Transport" },
    { name: "Hôtel", amount: -40000, category: "Loisirs" },
  ].map((x) => ({ ...x, date: today(), person: "Camille" })),
};
export const useBook = create(
  persist(() => initial, { name: "monexo-demo-v1" }),
);
// Adaptateur de démonstration. En production, récupérer les droits depuis le serveur.
export const billing = {
  checkout: (plan: number) => useBook.setState({ plan }),
};
export function totals(entries: Entry[], month: string) {
  let balance = 1083000,
    income = 0,
    spent = 0;
  for (const e of entries) {
    balance += e.amount;
    if (e.date.startsWith(month))
      e.amount > 0 ? (income += e.amount) : (spent -= e.amount);
  }
  return { balance, income, spent };
}
