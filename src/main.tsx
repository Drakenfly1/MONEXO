import { createRoot } from "react-dom/client";
import {
  BrowserRouter,
  Link,
  NavLink,
  Routes,
  Route,
  useNavigate,
  useLocation,
} from "react-router-dom";
import { useState, useEffect, useRef } from "react";
import { motion, MotionConfig } from "motion/react";
import {
  ArrowUpRight,
  ChartNoAxesColumn,
  Wallet,
  Target,
  Sparkles,
  Users,
  Menu,
  X,
  Bell,
  Search,
  Plus,
  Trash2,
  ArrowRight,
  Landmark,
  ShoppingBag,
  Train,
  Plane,
} from "lucide-react";
import "@fontsource-variable/outfit";
import "./style.css";
import {
  useBook,
  today,
  totals,
  plans,
  categories,
  euro,
  billing,
} from "./finance";
const links = ["Accueil", "Fonctionnalités", "Assistant", "Tarifs", "FAQ"];
const paths = ["/", "/fonctionnalites", "/assistant", "/tarifs", "/faq"];
function Logo() {
  return (
    <Link className="logo" to="/">
      <svg width="36" height="29" viewBox="0 0 36 29">
        <path fill="#397bff" d="M0 26 10 3H17L8 26Z" />
        <path fill="#88bcff" d="M10 3H17L26 26H19Z" />
        <path fill="#57e4c0" d="M15 16 23 3H29L36 26H28L25 13L19 26Z" />
      </svg>
      MONEXO
    </Link>
  );
}
function Header() {
  const [open, set] = useState(false);
  return (
    <header>
      <Logo />
      <nav className={open ? "open" : ""}>
        {links.map((x, i) => (
          <NavLink key={x} to={paths[i]}>
            {x}
          </NavLink>
        ))}
      </nav>
      <Link className="btn" to="/app">
        Mon espace
      </Link>
      <button
        className="menu"
        aria-label="Menu"
        aria-expanded={open}
        onClick={() => set(!open)}
      >
        {open ? <X /> : <Menu />}
      </button>
    </header>
  );
}
function Stars() {
  return (
    <div className="stars" aria-hidden>
      {Array.from({ length: 185 }, (_, i) => (
        <i
          key={i}
          style={{
            left: ((i * 37.17) % 100) + "%",
            top: ((i * i * 1.719) % 100) + "%",
            width: i % 13 ? 2 : 5,
            animationDelay: -i * 0.41 + "s",
          }}
        />
      ))}
    </div>
  );
}
function Preview() {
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
const features = [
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
function Cards() {
  return (
    <section>
      <h2>Vos finances au quotidien</h2>
      <div className="cards fan">
        {features.map(([Icon, title, body], i) => (
          <motion.div
            key={title}
            initial={{
              opacity: 0,
              x: [60, -60, 90, 0, -90][i],
              y: 45,
              rotate: [7, -7, -7, 0, 7][i],
            }}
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
function AI() {
  return (
    <section>
      <h2>Un assistant pour vos décisions</h2>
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
function Home() {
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
function Pricing() {
  const [choice, set] = useState(0),
    dialog = useRef<HTMLDialogElement>(null),
    go = useNavigate();
  return (
    <section>
      <h2>Choisissez votre formule</h2>
      <p>Démo locale · Aucun paiement réel</p>
      <div className="cards">
        {plans.map((x, i) => (
          <article key={x}>
            <h3>{x}</h3>
            <h2>{["0", "7,99", "14,99"][i]} €</h2>par mois
            <p>
              {
                [
                  "Transactions, budget mensuel et objectif d’épargne",
                  "Essential avec analyses par catégorie et export CSV",
                  "Premium avec suivi par membre et bilan familial",
                ][i]
              }
            </p>
            <button
              className="btn"
              onClick={() => {
                set(i);
                dialog.current?.showModal();
              }}
            >
              Essayer {x}
            </button>
          </article>
        ))}
      </div>
      <dialog ref={dialog}>
        <h3>Activer {plans[choice]} ?</h3>
        <p>
          Simulation gratuite dans ce navigateur. Vos opérations seront
          conservées.
        </p>
        <button onClick={() => dialog.current?.close()}>Annuler</button>{" "}
        <button
          className="btn"
          onClick={() => {
            billing.checkout(choice);
            go("/app");
          }}
        >
          Confirmer
        </button>
      </dialog>
    </section>
  );
}
function FAQ() {
  return (
    <section>
      <h2>Questions fréquentes</h2>
      {[
        [
          "Où sont mes données ?",
          "Sur ce navigateur uniquement. Utilisez des données fictives.",
        ],
        [
          "Puis-je changer de formule ?",
          "Oui, depuis Tarifs. Le changement est simulé sans carte bancaire.",
        ],
        [
          "Comment est calculé mon budget restant ?",
          "Les dépenses du mois sont déduites du plafond choisi. Les revenus augmentent le solde du compte.",
        ],
        [
          "Comment fonctionne l’assistant ?",
          "Il utilise les chiffres de votre démo et des règles de calcul locales.",
        ],
      ].map(([q, a]) => (
        <details key={q}>
          <summary>{q}</summary>
          <p>{a}</p>
        </details>
      ))}
    </section>
  );
}
function Dashboard() {
  const { entries, budget, plan, saved, goal } = useBook(),
    modal = useRef<HTMLDialogElement>(null);
  const [month, setMonth] = useState(today().slice(0, 7)),
    [filter, setFilter] = useState("");
  const { balance, income, spent } = totals(entries, month);
  const current = entries.filter((x) => x.date.startsWith(month));
  const page = useLocation().pathname.split("/")[2] || "";
  const tabs = [
    "",
    "transactions",
    "budget",
    "objectif",
    "assistant",
    "analyse",
  ];
  const remaining = budget - spent;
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
            <strong>{euro([balance, income, spent, remaining][i])}</strong>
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
              save={(budget) => useBook.setState({ budget })}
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
            save={(saved) => useBook.setState({ saved })}
          />
          <Amount
            label="Montant cible (€)"
            save={(goal) => useBook.setState({ goal })}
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
            {categories.map((c) => {
              const v = totals(
                current.filter((x) => x.category === c),
                month,
              ).spent;
              return (
                <div key={c}>
                  {c} · {euro(v)}
                  <progress value={v} max={spent || 1} />
                </div>
              );
            })}
            {plan === 2 &&
              Array.from(new Set(current.map((e) => e.person))).map((p) => (
                <p key={p}>
                  {p} · dépenses{" "}
                  {euro(
                    totals(
                      current.filter((e) => e.person === p),
                      month,
                    ).spent,
                  )}
                </p>
              ))}
            <a
              className="btn"
              download="monexo.csv"
              href={
                "data:text/csv;charset=utf-8," +
                encodeURIComponent(
                  [
                    "Date;Catégorie;Centimes",
                    ...current.map((e) =>
                      [e.date, e.category, e.amount].join(";"),
                    ),
                  ].join("\n"),
                )
              }
            >
              Exporter CSV
            </a>
          </article>
        ))}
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
          {current
            .filter((e) => e.name.toLowerCase().includes(filter.toLowerCase()))
            .reverse()
            .map((e) => (
              <div className="row" key={entries.indexOf(e)}>
                <div>
                  {e.name}
                  <small>
                    {e.date} · {e.category} · {e.person}
                  </small>
                </div>
                <b>{euro(e.amount)}</b>
                <button
                  aria-label={"Supprimer " + e.name}
                  onClick={() =>
                    confirm("Supprimer cette opération ?") &&
                    useBook.setState({
                      entries: entries.filter((x) => x !== e),
                    })
                  }
                >
                  <Trash2 />
                </button>
              </div>
            ))}
          {!current.some((e) =>
            e.name.toLowerCase().includes(filter.toLowerCase()),
          ) && "Aucune opération"}
        </article>
      )}
      <dialog ref={modal}>
        <form
          onSubmit={(e) => {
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
          }}
        >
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
function Amount({ label, save }: { label: string; save: (v: number) => void }) {
  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        save(Math.round(Number(new FormData(e.currentTarget).get("v")) * 100));
        e.currentTarget.reset();
      }}
    >
      <label>
        {label}
        <input
          type="number"
          min=".01"
          max="999999999"
          step=".01"
          name="v"
          required
        />
      </label>
      <button className="btn">Actualiser</button>
    </form>
  );
}
function Site() {
  const path = useLocation().pathname;
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [path]);
  if (path.startsWith("/app")) return <Dashboard />;
  return (
    <motion.div key={path} initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
      <Header />
      <Routes>
        {[
          <Home />,
          <>
            <Cards />
            <div className="frame">
              <Preview />
            </div>
          </>,
          <AI />,
          <Pricing />,
          <FAQ />,
        ].map((x, i) => (
          <Route key={i} path={paths[i]} element={x} />
        ))}
      </Routes>
      <footer>
        <Stars />
        <Logo />
        <h2>À vous de jouer.</h2>
        <p>
          Explorez MONEXO avec des données de démonstration.
          <br />
          Sans inscription ni carte bancaire.
        </p>
        <Link className="btn" to="/app">
          Explorer la démo <ArrowUpRight />
        </Link>
        <div className="ribbon">
          {links.map((x, i) => (
            <Link key={x} to={paths[i]}>
              {x}
            </Link>
          ))}
        </div>
      </footer>
    </motion.div>
  );
}
createRoot(document.getElementById("root")!).render(
  <MotionConfig reducedMotion="user">
    <BrowserRouter>
      <Site />
    </BrowserRouter>
  </MotionConfig>,
);
function Showcase() {
  return (
    <section>
      <h2>
        Tout voir en
        <br /> un coup d’œil
      </h2>
      <motion.div
        className="show"
        initial={{ y: 50, opacity: 0 }}
        viewport={{ once: true }}
        whileInView={{ y: 0, opacity: 1 }}
      >
        <Link to="/app">
          <h3>Un tableau de bord pour tout suivre.</h3>Explorer la démo ↗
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
          <h3>Prochaine étape, le Japon.</h3>600 € à épargner →
        </Link>
      </motion.div>
    </section>
  );
}
