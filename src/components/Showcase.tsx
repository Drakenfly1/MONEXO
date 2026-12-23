import { Title } from "./Title";
import { Link } from "react-router-dom";

import { Plane } from "lucide-react";
import { Stars } from "../components/Stars";
import { Preview } from "../components/Preview";
export function Showcase() {
  return (
    <section>
      <Title lines={["Tout voir en", "un coup d’œil"]} />
      <div className="show">
        <Link to="/app">
          <h3>Un tableau de bord pour tout suivre.</h3>Explorer la démo
          <Stars />
        </Link>
        <div>
          <Preview />
        </div>
        <Link to="/app/budget">
          <div className="receipts">
            {["Courses −32 €", "Train −48 €", "Café −4 €"].map((x) => (
              <span key={x}>{x}</span>
            ))}
          </div>
          <h3>Gardez le cap</h3>Budget mensuel · 86 %
          <progress value={86} max={100} />
          350 € disponibles
        </Link>
        <Link to="/app/objectif">
          <Plane />
          <h3>Prochaine étape, le Japon.</h3>600 € à épargner
        </Link>
      </div>
    </section>
  );
}
