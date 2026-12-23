import { Title } from "./Title";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
export function AI() {
  return (
    <section>
      <Title lines={["Un assistant pour vos décisions"]} />
      <p>Combien puis-je encore dépenser ce mois-ci ?</p>
      <div className="flow">
        <div>
          {["Revenus", "Budget", "Dépenses", "Objectifs"].map((x, i) => (
            <article key={x}>
              {x}
              <small>
                {
                  [
                    "3 800 € reçus",
                    "2 500 € prévus",
                    "2 150 € dépensés",
                    "80 % du voyage",
                  ][i]
                }
              </small>
            </article>
          ))}
        </div>
        <svg
          className="bus"
          viewBox="0 0 180 200"
          preserveAspectRatio="none"
          aria-hidden="true"
        >
          {[1, -1].map((d) => (
            <path
              key={d}
              d={`M0 ${100 + d * 58} H58 q18 0 18 ${-d * 18} v${-d * 22} q0 ${-d * 18} 18 ${-d * 18} H180`}
            />
          ))}
        </svg>
        <Link to="/app/assistant" aria-label="Simuler mon budget">
          <svg className="chip" viewBox="-150 -150 300 300" aria-hidden="true">
            {Array.from({ length: 4 }, (_, n) => (
              <g key={n} transform={"rotate(" + 90 * n + ")"}>
                {Array.from({ length: 11 }, (_, i) => {
                  const x = 7 * i - 35,
                    y = 78 + ((i * 23 + n * 13) % 51);
                  return (
                    <g key={i}>
                      <path d={`M${x} 40V62l${x * 0.65} 16V${y}`} />
                      <circle cx={x * 1.65} cy={y} r="1.7" />
                    </g>
                  );
                })}
              </g>
            ))}
          </svg>
          IA
        </Link>
      </div>
      <Link className="btn" to="/app/assistant">
        Tester le simulateur <ArrowRight />
      </Link>
    </section>
  );
}
