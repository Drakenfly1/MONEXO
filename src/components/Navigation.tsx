import { Title } from "./Title";
import { Stars } from "./Stars";
import { Link, NavLink } from "react-router-dom";
import { useState } from "react";
import { ArrowUpRight, Menu, X } from "lucide-react";
export const links = [
  "Accueil",
  "Fonctionnalités",
  "Assistant",
  "Tarifs",
  "FAQ",
];
export const paths = ["/", "/fonctionnalites", "/assistant", "/tarifs", "/faq"];
export function Logo() {
  return (
    <Link className="logo" to="/">
      <svg width="36" height="29" viewBox="0 0 36 29">
        <path fill="#4b44f0" d="M0 26 10 3H17L8 26Z" />
        <path fill="#c9c6ff" d="M10 3H17L26 26H19Z" />
        <path fill="#b4a9ff" d="M15 16 23 3H29L36 26H28L25 13L19 26Z" />
      </svg>
      MONEXO
    </Link>
  );
}
export function Header() {
  const [open, set] = useState(false);
  return (
    <header
      onKeyDown={(e) => {
        if (e.key === "Escape") {
          set(false);
          e.currentTarget.querySelector("button")?.focus();
        }
      }}
      onClick={(e) => {
        if ((e.target as Element).closest("a")) set(false);
      }}
    >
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
export function Footer() {
  return (
    <footer>
      <Stars />
      <Logo />
      <Title lines={["À vous de jouer."]} />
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
  );
}
