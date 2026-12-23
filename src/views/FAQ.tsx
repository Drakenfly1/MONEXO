export function FAQ() {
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
