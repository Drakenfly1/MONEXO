import { Link } from "react-router-dom";
import {
  Bell,
  Search,
  Landmark,
  ShoppingBag,
  Train,
  Plane,
} from "lucide-react";
import { categories } from "../models/finance";
export function Preview() {
  return (
    <Link
      to="/app"
      className="preview"
      aria-label="Ouvrir le tableau de bord de démonstration"
    >
      <div className="bar">
        <strong>MONEXO</strong>
        <span>Vue d’ensemble　　 Transactions　　 Budgets　　 Objectifs</span>
        <Search />
        <Bell />
        <b>CM</b>
      </div>
      <h3>Bonjour, Camille</h3>
      <div className="metrics">
        {["Solde total", "Revenus", "Dépenses", "Budget restant"].map(
          (s, i) => (
            <div key={s}>
              {s}
              <strong>{["12 480", "3 800", "2 150", "350"][i]} €</strong>
            </div>
          ),
        )}
      </div>
      <div className="panes">
        <article>
          Répartition
          {categories.map((c, i) => {
            const Icon = [Landmark, ShoppingBag, Train, Plane][i];
            return (
              <p key={c}>
                <Icon />
                {c}
                <b>{[1250, 320, 180, 400][i]} €</b>
              </p>
            );
          })}
        </article>
        <article>
          Évolution du solde <small>30 jours　⌄</small>
          <svg viewBox="0 0 420 148">
            <defs>
              <linearGradient id="fill" x2="0" y2="1">
                <stop stopColor="#387bff" stopOpacity=".55" />
                <stop offset="1" stopColor="#387bff" stopOpacity="0" />
              </linearGradient>
            </defs>
            {[25, 65, 105, 145].map((y) => (
              <path
                key={y}
                stroke="#ffffff17"
                strokeDasharray="4"
                d={"M0 " + y + "h420"}
              />
            ))}
            <path
              fill="url(#fill)"
              stroke="#5794ff"
              strokeWidth="3"
              d="M0 112 Q25 120 48 80 T100 83 T158 94 T220 60 T280 69 T340 43 T420 14 V155H0"
            />
            <path
              fill="none"
              stroke="#57e4c0"
              strokeWidth="2"
              d="M0 126 Q40 80 90 112 T170 95 T245 101 T310 85 T420 68"
            />
          </svg>
        </article>
        <article>
          Objectif　↗<h3>Voyage au Japon</h3>2 400 € sur 3 000 €
          <progress value="80" max="100" />
          80 % atteint
        </article>
      </div>
    </Link>
  );
}
