import { plans } from "../models/finance";
import { usePricing } from "../controllers/usePricing";
export function Pricing() {
  const { choice, set, dialog, confirmPlan } = usePricing();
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
        <button className="btn" onClick={confirmPlan}>
          Confirmer
        </button>
      </dialog>
    </section>
  );
}
