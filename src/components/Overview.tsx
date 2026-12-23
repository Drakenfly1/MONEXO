import { useState } from "react";
import { Link } from "react-router-dom";
import { ArrowUpRight, Plane } from "lucide-react";
import { euro } from "../models/finance";
import type { useDashboard } from "../controllers/useDashboard";
type Data = Pick<
  ReturnType<typeof useDashboard>,
  "history" | "spent" | "budget" | "breakdown" | "goal" | "saved"
>;
export function Overview({
  history,
  spent,
  budget,
  breakdown,
  goal,
  saved,
}: Data) {
  const [index, set] = useState<number>();
  const low = Math.min(...history.map((p) => p.value)),
    high = Math.max(...history.map((p) => p.value));
  const coords = history.map(({ value }, i) => [
    10 + (580 * i) / Math.max(1, history.length - 1),
    high === low ? 85 : 155 - (140 * (value - low)) / (high - low),
  ]);
  const path = "M" + coords.join(" L");
  const point = history[index ?? -1] ?? history.at(-1)!;
  const ratio = spent / budget;
  return (
    <div className="overview">
      <article className="curve">
        <div className="bar">
          <h3>Évolution du solde</h3>
          <Link to="/app/transactions">
            Opérations <ArrowUpRight />
          </Link>
        </div>
        <div className="readout">
          {point.name} · <b>{euro(point.value)}</b>
        </div>
        <svg
          viewBox="0 0 600 180"
          onPointerLeave={() => set(undefined)}
          aria-label="Solde après chaque opération"
        >
          <defs>
            <linearGradient id="shade" x2="0" y2="1">
              <stop stopColor="#9682ff" stopOpacity=".48" />
              <stop offset="1" stopColor="#7854ff" stopOpacity="0" />
            </linearGradient>
          </defs>
          {[15, 50, 85, 120, 155].map((y) => (
            <path
              key={y}
              stroke="#ffffff18"
              strokeDasharray="4 5"
              d={"M0 " + y + "H600"}
            />
          ))}
          <path
            fill="url(#shade)"
            d={path + " L" + coords.at(-1)![0] + " 180 H10Z"}
          />
          <path
            fill="none"
            stroke="#ac98ff"
            strokeWidth="3"
            strokeLinejoin="round"
            d={path}
          />
          {coords.map(([x, y], i) => (
            <g
              key={i}
              tabIndex={0}
              role="img"
              aria-label={history[i].name + " " + euro(history[i].value)}
              onFocus={() => set(i)}
              onBlur={() => set(undefined)}
              onPointerEnter={() => set(i)}
            >
              <circle cx={x} cy={y} r="17" fill="transparent" />
              <circle
                cx={x}
                cy={y}
                r={index === i ? 8 : 5}
                fill="#211c39"
                stroke="#d4ccff"
                strokeWidth="3"
              />
            </g>
          ))}
        </svg>
        <div className="bar">
          <small>Début du mois</small>
          <small>{history.length - 1} opération(s)</small>
        </div>
        <Link className="trip" to="/app/objectif">
          <Plane /> Voyage au Japon <progress value={saved} max={goal} />
          {euro(saved)} / {euro(goal)}
        </Link>
      </article>
      <article>
        <div className="bar">
          <h3>Budget du mois</h3>
          <Link aria-label="Ajuster le budget" to="/app/budget">
            <ArrowUpRight />
          </Link>
        </div>
        <div className="meter">
          <svg viewBox="0 0 120 120">
            <circle cx="60" cy="60" r="51" pathLength="100" />
            <circle
              cx="60"
              cy="60"
              r="51"
              pathLength="100"
              stroke={ratio > 1 ? "#ff958d" : "#a996ff"}
              strokeDasharray={Math.min(100, ratio * 100) + " 100"}
            />
          </svg>
          <b>{Math.round(ratio * 100)} %</b>
          <small>de {euro(budget)}</small>
        </div>
        {breakdown.map(({ category, value }, i) => (
          <div className="legend" key={category}>
            <i
              style={{
                background: ["#a996ff", "#61ddca", "#ffb17b", "#78acff"][i],
              }}
            />
            {category}
            <b>{euro(value)}</b>
          </div>
        ))}
      </article>
    </div>
  );
}
