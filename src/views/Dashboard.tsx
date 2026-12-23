import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { Link, NavLink } from "react-router-dom";
import { X, Plus, Trash2 } from "lucide-react";
import { today, plans, categories, euro } from "../models/finance";
import { Logo } from "../components/Navigation";
import { Amount } from "../components/Amount";
import { useDashboard } from "../controllers/useDashboard";
const keys = new WeakMap<object, number>();
let sequence = 0;
function entryKey(entry: object) {
  if (!keys.has(entry)) keys.set(entry, ++sequence);
  return keys.get(entry);
}
export function Dashboard() {
  const reduced = useReducedMotion();
  const {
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
  } = useDashboard();
  const tabs = [
    "",
    "transactions",
    "budget",
    "objectif",
    "assistant",
    "analyse",
  ];
  return (
    <main>
      <div className="bar">
        <Logo />
        <Link to="/tarifs">Démo locale · {plans[plan]} ↗</Link>
      </div>
      <div className="tabs">
        {tabs.map((t, i) => (
          <NavLink key={t} end to={t ? "/app/" + t : "/app"}>
            {
              [
                "Vue d’ensemble",
                "Transactions",
                "Budget",
                "Objectif",
                "Assistant",
                "Analyses",
              ][i]
            }
          </NavLink>
        ))}
      </div>
      <div className="bar">
        <h3>Bonjour, Camille</h3>
        <input
          aria-label="Période"
          type="month"
          value={month}
          onChange={(e) => e.target.value && setMonth(e.target.value)}
        />
        <button className="btn" onClick={() => modal.current?.showModal()}>
          <Plus />
          Ajouter
        </button>
      </div>
      <div className="metrics">
        {[
          "Solde actuel",
          "Revenus du mois",
          "Dépenses du mois",
          "Budget restant",
        ].map((x, i) => (
          <article key={x}>
            {x}
            <strong key={[balance, income, spent, remaining][i]}>
              {euro([balance, income, spent, remaining][i])}
            </strong>
          </article>
        ))}
      </div>
      {remaining < 0 && (
        <p role="alert">Budget dépassé de {euro(-remaining)}</p>
      )}
      {(!page || page === "budget") && (
        <article>
          <h3>Budget mensuel · {Math.round((spent / budget) * 100)} %</h3>
          <progress max={budget} value={spent} />
          {euro(spent)} sur {euro(budget)}
          {page && (
            <Amount
              label="Nouveau plafond mensuel (€)"
              save={(budget) => setLimit("budget", budget)}
            />
          )}
        </article>
      )}
      {page === "objectif" && (
        <article>
          <h3>Voyage au Japon</h3>
          <progress value={saved} max={goal} />
          {euro(saved)} sur {euro(goal)} · Épargne suivie séparément du compte
          <Amount
            label="Total déjà épargné (€)"
            save={(saved) => setLimit("saved", saved)}
          />
          <Amount
            label="Montant cible (€)"
            save={(goal) => setLimit("goal", goal)}
          />
        </article>
      )}
      {page === "assistant" && (
        <article>
          <h3>Simulation locale · Combien puis-je dépenser ?</h3>
          {remaining <= 0
            ? "Votre budget est épuisé."
            : balance <= 0
              ? "Votre solde est insuffisant."
              : "Votre marge dans le budget est de " +
                euro(remaining) +
                ". En tenant compte du solde actuel, le plafond disponible est de " +
                euro(Math.min(balance, remaining)) +
                ", avant vos prochaines charges."}
        </article>
      )}
      {page === "analyse" &&
        (plan === 0 ? (
          <Link className="btn" to="/tarifs">
            Débloquer les analyses avec Premium
          </Link>
        ) : (
          <article>
            <h3>Dépenses par catégorie</h3>
            {breakdown.map(({ category, value }) => (
              <div key={category}>
                {category} · {euro(value)}
                <progress value={value} max={spent || 1} />
              </div>
            ))}
            {plan === 2 &&
              family.map(({ person, value }) => (
                <p key={person}>
                  {person} · dépenses {euro(value)}
                </p>
              ))}
            <a className="btn" download="monexo.csv" href={csv}>
              Exporter CSV
            </a>
          </article>
        ))}{" "}
      {(!page || page === "transactions") && (
        <article>
          <div className="bar">
            <h3>Transactions</h3>
            <input
              type="search"
              placeholder="Rechercher"
              value={filter}
              onChange={(e) => setFilter(e.target.value)}
            />
          </div>
          <AnimatePresence initial={false}>
            {visible.map((e) => (
              <motion.div
                initial={reduced ? false : { opacity: 0, y: -8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={reduced ? {} : { opacity: 0, height: 0, paddingBlock: 0 }}
                transition={{ duration: reduced ? 0 : 0.18 }}
                className="row"
                key={entryKey(e)}
              >
                {" "}
                <div>
                  {e.name}
                  <small>
                    {e.date} · {e.category} · {e.person}
                  </small>
                </div>
                <b>{euro(e.amount)}</b>
                <button
                  aria-label={"Supprimer " + e.name}
                  onClick={() => remove(e)}
                >
                  <Trash2 />
                </button>
              </motion.div>
            ))}
          </AnimatePresence>
          {!visible.length && "Aucune opération"}{" "}
        </article>
      )}
      <dialog ref={modal}>
        <form onSubmit={submit}>
          <div className="bar">
            <h3>Nouvelle opération</h3>
            <button
              type="button"
              aria-label="Fermer"
              onClick={() => modal.current?.close()}
            >
              <X />
            </button>
          </div>
          <label>
            Libellé
            <input name="name" required maxLength={50} pattern=".*\S.*" />
          </label>
          <label>
            Montant (€)
            <input
              name="amount"
              type="number"
              required
              min=".01"
              max="999999999"
              step=".01"
            />
          </label>
          <label>
            Catégorie
            <select name="cat">
              {[...categories, "Revenu"].map((x) => (
                <option key={x}>{x}</option>
              ))}
            </select>
          </label>
          <label>
            Date
            <input
              name="date"
              type="date"
              required
              defaultValue={today()}
              max={today()}
            />
          </label>
          {plan === 2 && (
            <label>
              Membre
              <input
                name="person"
                defaultValue="Camille"
                required
                maxLength={30}
              />
            </label>
          )}
          <button className="btn">Enregistrer</button>
        </form>
      </dialog>
    </main>
  );
}
