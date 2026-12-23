import { useLocation } from "react-router-dom";
import { useState, useRef, type FormEvent } from "react";
import {
  useBook,
  today,
  totals,
  categories,
  type Entry,
} from "../models/finance";
export function useDashboard() {
  const { entries, budget, plan, saved, goal } = useBook(),
    modal = useRef<HTMLDialogElement>(null);
  const [month, setMonth] = useState(today().slice(0, 7)),
    [filter, setFilter] = useState("");
  const { balance, income, spent } = totals(entries, month);
  const current = entries.filter((x) => x.date.startsWith(month));
  const page = useLocation().pathname.split("/")[2] || "";
  const remaining = budget - spent;

  const visible = current
    .filter((e) => e.name.toLowerCase().includes(filter.toLowerCase()))
    .reverse();
  const setLimit = (key: "budget" | "saved" | "goal", value: number) =>
    useBook.setState({ [key]: value });
  function remove(e: Entry) {
    confirm("Supprimer cette opération ?") &&
      useBook.setState({
        entries: entries.filter((x) => x !== e),
      });
  }
  function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const f = new FormData(e.currentTarget),
      category = String(f.get("cat")),
      date = String(f.get("date"));
    useBook.setState({
      entries: [
        ...entries,
        {
          name: String(f.get("name")),
          person: String(f.get("person") || "Camille"),
          date,
          category,
          amount:
            Math.round(Number(f.get("amount")) * 100) *
            (category === "Revenu" ? 1 : -1),
        },
      ],
    });
    setMonth(date.slice(0, 7));
    setFilter("");
    e.currentTarget.reset();
    modal.current?.close();
  }
  const expenses = (list: Entry[]) => totals(list, month).spent;
  const breakdown = categories.map((category) => ({
    category,
    value: expenses(current.filter((e) => e.category === category)),
  }));
  const family = Array.from(
    new Set(current.map((e) => e.person)),
    (person) => ({
      person,
      value: expenses(current.filter((e) => e.person === person)),
    }),
  );
  const csv =
    "data:text/csv;charset=utf-8," +
    encodeURIComponent(
      [
        "Date;Catégorie;Centimes",
        ...current.map((e) => [e.date, e.category, e.amount].join(";")),
      ].join("\n"),
    );
  return {
    modal,
    budget,
    plan,
    saved,
    goal,
    month,
    setMonth,
    filter,
    setFilter,
    balance,
    income,
    spent,
    page,
    remaining,
    visible,
    setLimit,
    remove,
    submit,
    breakdown,
    family,
    csv,
  };
}
