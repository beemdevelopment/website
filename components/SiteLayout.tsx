import { useEffect, useRef, useState, type ReactNode } from "react";
import {
  ArrowDown,
  ArrowDownToLine,
  ArrowUpRight,
  Heart,
  Menu,
  Moon,
  Sun,
  X,
} from "lucide-react";
import "./site.css";

const github = "https://github.com/beemdevelopment/Aegis";

export default function SiteLayout({
  children,
  isHome = false,
}: {
  children: ReactNode;
  isHome?: boolean;
}) {
  const [dark, setDark] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  // Anchors point to the landing page when rendered on any other page.
  const home = isHome ? "" : "/";

  useEffect(() => {
    try {
      setDark(localStorage.getItem("aegis-theme") === "dark");
    } catch {
      /* Theme remains available when storage is blocked. */
    }
  }, []);

  function toggleTheme() {
    const next = !dark;
    setDark(next);
    try {
      localStorage.setItem("aegis-theme", next ? "dark" : "light");
    } catch {
      /* Persisting the preference is optional. */
    }
  }

  return (
    <div className={`aegis-site${dark ? " night" : ""}`}>
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <header
        className="site-header"
        onKeyDown={(event) => {
          if (event.key === "Escape" && menuOpen) {
            event.preventDefault();
            setMenuOpen(false);
            menuButtonRef.current?.focus();
          }
        }}
      >
        <div className="container header-inner">
          <a href={isHome ? "#" : "/"} className="brand" aria-label="Aegis home">
            <img src="/aegis.svg" alt="" width="34" height="31" />
            <span>Aegis</span>
          </a>
          <nav
            className={`main-nav${menuOpen ? " is-open" : ""}`}
            id="main-navigation"
            aria-label="Main navigation"
          >
            <a href={`${home}#features`} onClick={() => setMenuOpen(false)}>
              Features
            </a>
            <a href={`${home}#open-source`} onClick={() => setMenuOpen(false)}>
              Open source <ArrowUpRight size={13} />
            </a>
            <a href={`${home}#faq`} onClick={() => setMenuOpen(false)}>
              Support
            </a>
          </nav>
          <div className="header-actions">
            <button
              className="icon-button theme-button"
              onClick={toggleTheme}
              aria-label={
                dark ? "Switch to light theme" : "Switch to dark theme"
              }
            >
              {dark ? <Sun size={19} /> : <Moon size={19} />}
            </button>
            <a className="button button-small" href={`${home}#download`}>
              Download <ArrowDownToLine size={15} />
            </a>
            <button
              ref={menuButtonRef}
              className="icon-button menu-button"
              aria-label={menuOpen ? "Close navigation" : "Open navigation"}
              aria-expanded={menuOpen}
              aria-controls="main-navigation"
              onClick={() => setMenuOpen(!menuOpen)}
            >
              {menuOpen ? <X /> : <Menu />}
            </button>
          </div>
        </div>
      </header>

      <main id="main">{children}</main>

      <footer className="site-footer container">
        <div className="footer-main">
          <div>
            <a href={isHome ? "#" : "/"} className="brand">
              <img src="/aegis.svg" alt="" width="30" height="27" />
              <span>Aegis</span>
            </a>
            <p>Free and open-source 2FA for Android.</p>
          </div>
          <nav aria-label="Footer navigation">
            <a href={github}>
              GitHub <ArrowUpRight size={13} />
            </a>
            <a href="/privacy">Privacy policy</a>
            <a href="mailto:beemdevelopment+support@gmail.com">Get in touch</a>
            <a href="https://www.buymeacoffee.com/beemdevelopment">
              Support the project <Heart size={13} />
            </a>
          </nav>
        </div>
        <div className="footer-bottom">
          <div className="footer-credit">
            <p>
              Created by <a href="https://github.com/alexbakker">Alexander Bakker</a>{" "}
              and <a href="https://schattgen.nl">Michael Schättgen</a>.
            </p>
            <p>
              Aegis is developed by{" "}
              <a href="https://github.com/beemdevelopment">Beem Development</a>.
            </p>
          </div>
          <a href="#" aria-label="Back to top">
            Back to top <ArrowDown size={13} />
          </a>
        </div>
      </footer>
    </div>
  );
}
