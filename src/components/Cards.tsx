import { Link } from "react-router-dom";
import { motion, useReducedMotion } from "motion/react";
import {
  ChartNoAxesColumn,
  Wallet,
  Target,
  Sparkles,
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
    Sparkles,
    "Assistant",
    "Estimez ce que vous pouvez encore dépenser ce mois-ci.",
  ],
] as const;
export function Cards() {
  const reduce = useReducedMotion();
  return (
    <section>
      <h2>Vos finances au quotidien</h2>
      <div className="cards fan">
        {features.map(([Icon, title, body], i) => (
          <motion.div
            key={title}
            initial={
              reduce
                ? false
                : {
                    opacity: 0,
                    x: [60, -60, 90, 0, -90][i],
                    y: 45,
                    rotate: [7, -7, -7, 0, 7][i],
                  }
            }
            viewport={{ once: true }}
            whileInView={{ opacity: 1, x: 0, y: 0, rotate: 0 }}
            transition={{
              type: "spring",
              damping: 19,
              stiffness: 105,
              delay: i * 0.045,
            }}
          >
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
          </motion.div>
        ))}
      </div>
    </section>
  );
}
