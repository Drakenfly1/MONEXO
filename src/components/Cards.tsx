import { Title } from "./Title";
import { Link } from "react-router-dom";

import {
  ChartNoAxesColumn,
  Wallet,
  Target,
  Calculator,
  Users,
} from "lucide-react";
export const features = [
  [
    Wallet,
    "Transactions",
    "Ajoutez une dépense et voyez immédiatement ce qu’il vous reste.",
  ],
  [
    ChartNoAxesColumn,
    "Budgets",
    "Repérez les catégories qui pèsent le plus ce mois-ci.",
  ],
  [
    Target,
    "Objectifs",
    "Suivez votre épargne et ajustez votre prochain versement.",
  ],
  [Users, "Famille", "Distinguez les contributions de chaque membre du foyer."],
  [
    Calculator,
    "Assistant",
    "Estimez ce que vous pouvez encore dépenser ce mois-ci.",
  ],
] as const;
export function Cards() {
  return (
    <section className="deck">
      <div className="stage">
        <Title lines={["Vos finances au quotidien"]} />
        <div className="cards fan">
          {features.map(([Icon, title, body], i) => (
            <div key={title}>
              <Link
                to={
                  [
                    "/app/transactions",
                    "/app/budget",
                    "/app/objectif",
                    "/tarifs",
                    "/assistant",
                  ][i]
                }
              >
                <Icon />
                <h3>{title}</h3>
                {body}
              </Link>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
