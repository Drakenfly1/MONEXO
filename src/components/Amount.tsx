export function Amount({
  label,
  save,
}: {
  label: string;
  save: (v: number) => void;
}) {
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
