import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";
import { categories } from "../models/finance";
import { Stars } from "../components/Stars";
import { Preview } from "../components/Preview";
import { features, Cards } from "../components/Cards";
import { AI } from "../components/AI";
import { Showcase } from "../components/Showcase";
export function Home() {
  return (
    <>
      <div className="hero">
        <Stars />
        <h1>
          <em>Maîtrisez</em> vos finances.
          <br />
          Donnez vie à vos projets.
        </h1>
        <p>
          Suivez vos dépenses, pilotez votre budget et préparez
          <br /> votre avenir avec MONEXO.
        </p>
        <div className="actions">
          <Link className="btn" to="/app">
            Explorer la démo <ArrowUpRight />
          </Link>
          <Link className="outline" to="/tarifs">
            Voir les offres
          </Link>
        </div>
        <div className="frame">
          <div className="beam" />
          <Preview />
        </div>
      </div>
      <div className="ribbon">
        {features.map(([Icon, x]) => (
          <strong key={x}>
            <Icon />
            {x}
          </strong>
        ))}
      </div>
      <section className="banner">
        <div>
          <h2>
            Où va votre
            <br /> argent ?
          </h2>
          <p>Chaque achat est relié à votre budget mensuel.</p>
          <Link to="/fonctionnalites">Découvrir les fonctionnalités →</Link>
        </div>
        <div>
          {[...categories, "Épargne"].map((x) => (
            <span key={x}>{x}</span>
          ))}
        </div>
      </section>
      <AI />
      <Showcase />
      <Cards />
    </>
  );
}
