import { useEffect, useRef, useState } from "react";
import {
  ArrowDown,
  ArrowDownToLine,
  ArrowRight,
  ArrowUpRight,
  Check,
  ChevronDown,
  Code2,
  Fingerprint,
  Github,
  Heart,
  LockKeyhole,
  Menu,
  MessageSquare,
  Moon,
  Palette,
  ScanLine,
  ShieldCheck,
  Smartphone,
  Star,
  Sun,
  WifiOff,
  X,
} from "lucide-react";
import { siGoogleplay, siFdroid } from "simple-icons/icons";
// @ts-expect-error The package's types omit the named export needed for Node SSR.
import { QRCode } from "react-qr-code";
import HeroScreenshot from "../../assets/screenshots/hero.png";
import ReviewWall from "../../components/Reviews/ReviewWall";
import "./App.css";

export { Page };

const github = "https://github.com/beemdevelopment/Aegis";
const playStore =
  "https://play.google.com/store/apps/details?id=com.beemdevelopment.aegis";
const fdroid = "https://f-droid.org/packages/com.beemdevelopment.aegis/";

const features = [
  {
    icon: LockKeyhole,
    title: "Protected at rest. Ready when you are.",
    text: "Your tokens stay in an encrypted vault on your device. Unlock with your password or biometrics, without compromising everyday convenience.",
    label: "Encrypted vault",
    details: ["Password protection", "Biometric unlock"],
  },
  {
    icon: ArrowDownToLine,
    title: "Change devices. Keep your access.",
    text: "Import from other authenticators, export your vault, and enable automatic backups. You decide where your data goes, now and in the future.",
    label: "Backups and portability",
    details: ["Automatic backups", "Import and export"],
  },
  {
    icon: Palette,
    title: "Built for the way you use Android.",
    text: "Organize accounts with groups and custom icons. Choose the layout and theme that work for you, with native support for Material You.",
    label: "Made for Android",
    details: ["Custom icons and groups", "Material You"],
  },
];

const faqs = [
  {
    question: "What is Aegis Authenticator?",
    answer: (
      <>
        Aegis is a free, open-source Android app that generates 2-step
        verification codes for your online accounts. It supports the
        industry-standard HOTP and TOTP algorithms, so it works with services
        that support authenticator apps.
      </>
    ),
  },
  {
    question: "Can I move from another authenticator?",
    answer: (
      <>
        Yes. Aegis can import tokens from a wide variety of authenticator apps,
        including Google Authenticator, andOTP, and FreeOTP. Available import
        methods vary by app. Check the{" "}
        <a href={`${github}#importing-from-other-apps`}>import documentation</a>{" "}
        for details, and keep a backup before switching.
      </>
    ),
  },
  {
    question: "Does Aegis work without an internet connection?",
    answer: (
      <>
        Yes. Your verification codes are generated on your device, so you can
        use them offline. You do not need to create an Aegis account or hand
        over your phone number.
      </>
    ),
  },
  {
    question: "What happens if I lose my phone?",
    answer: (
      <>
        You can restore your tokens on another Android device if you have
        exported a backup. Aegis also supports automatic backups to a location
        you choose. Set this up before you need it, keep your backup somewhere
        safe, and remember your vault password.
      </>
    ),
  },
  {
    question: "How can I report a bug or support the project?",
    answer: (
      <>
        Aegis is an independently developed, open-source project. Report bugs
        and suggest features on <a href={`${github}/issues`}>GitHub</a>,
        contribute code or translations, or{" "}
        <a href="https://www.buymeacoffee.com/beemdevelopment">
          buy us a coffee
        </a>
        . You can also{" "}
        <a href="mailto:beemdevelopment+support@gmail.com">email us</a> for
        support.
      </>
    ),
  },
];

function StoreIcon({ store }: { store: "play" | "fdroid" }) {
  return (
    <svg
      width="21"
      height="21"
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
    >
      <path d={store === "play" ? siGoogleplay.path : siFdroid.path} />
    </svg>
  );
}

function Page() {
  const [dark, setDark] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const menuButtonRef = useRef<HTMLButtonElement>(null);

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
          <a href="#" className="brand" aria-label="Aegis home">
            <img src="/aegis.svg" alt="" width="34" height="31" />
            <span>Aegis</span>
          </a>
          <nav
            className={`main-nav${menuOpen ? " is-open" : ""}`}
            id="main-navigation"
            aria-label="Main navigation"
          >
            <a href="#features" onClick={() => setMenuOpen(false)}>
              Features
            </a>
            <a href="#open-source" onClick={() => setMenuOpen(false)}>
              Open source <ArrowUpRight size={13} />
            </a>
            <a href="#faq" onClick={() => setMenuOpen(false)}>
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
            <a className="button button-small" href="#download">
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

      <main id="main">
        <section className="hero container" aria-labelledby="hero-title">
          <div className="hero-copy">
            <a href={github} className="eyebrow-pill">
              Open-source authentication for Android <ArrowUpRight size={13} />
            </a>
            <h1 id="hero-title">
              Aegis
              <br />
              <span>Authenticator</span>
            </h1>
            <p className="hero-tagline">Your security. Under your control.</p>
            <p className="hero-description">
              Aegis is a free, open-source authenticator for Android. Keep your
              verification codes in an encrypted vault, with backups and full
              control over your accounts.
            </p>
            <div className="store-buttons">
              <a href={playStore} className="button">
                <StoreIcon store="play" /> Get it on Google Play{" "}
                <ArrowUpRight size={16} />
              </a>
              <a href={fdroid} className="button button-outline">
                <StoreIcon store="fdroid" /> F-Droid
              </a>
            </div>
            <div className="privacy-note">
              <ShieldCheck size={18} aria-hidden="true" />
              <p>
                No account required. No ads. No data collection.
                <a href="/privacy">
                  Read our privacy policy{" "}
                  <ArrowUpRight size={12} aria-hidden="true" />
                </a>
              </p>
            </div>
            <div
              className="hero-metrics"
              role="group"
              aria-label="Aegis in numbers"
            >
              <a href={playStore}>
                <strong>
                  1M<span>+</span>
                </strong>
                <span>
                  <ArrowDownToLine size={14} /> Google Play downloads
                </span>
              </a>
              <a href={playStore}>
                <strong>
                  6k<span>+</span>
                </strong>
                <span>
                  <MessageSquare size={14} aria-hidden="true" /> Google Play
                  reviews
                </span>
              </a>
              <a href={`${github}/stargazers`}>
                <strong>
                  13k<span>+</span>
                </strong>
                <span>
                  <Star size={14} /> GitHub stars
                </span>
              </a>
            </div>
          </div>
          <div className="hero-art">
            <svg
              className="hero-ring"
              viewBox="0 0 558 558"
              fill="none"
              aria-hidden="true"
            >
              <defs>
                <linearGradient
                  id="hero-ring-gradient"
                  x1="79"
                  y1="16"
                  x2="105"
                  y2="237"
                  gradientUnits="userSpaceOnUse"
                >
                  <stop stopColor="#13B5C8" />
                  <stop offset="1" stopColor="#13B5C8" stopOpacity="0" />
                </linearGradient>
              </defs>
              <circle cx="279" cy="279" r="278" stroke="#13B5C8" opacity=".2" />
              <path
                d="M1 279C1 125.465 125.465 1 279 1"
                stroke="url(#hero-ring-gradient)"
                strokeLinecap="round"
              />
            </svg>
            <div className="phone-wrap">
              <img
                className="hero-phone"
                src={HeroScreenshot}
                alt="Aegis on Android showing a neatly organized vault of two-step verification codes"
                width="947"
                height="2000"
                loading="eager"
              />
            </div>
            <a
              className="hero-qr"
              href={playStore}
              aria-label="Scan this QR code to download Aegis from Google Play"
              title="Scan to download Aegis"
            >
              <QRCode
                value={playStore}
                size={88}
                level="M"
                bgColor="#ffffff"
                fgColor="#000000"
                aria-hidden="true"
              />
            </a>
          </div>
        </section>

        <div className="trust-strip">
          <div className="container trust-inner">
            <p>
              Built around
              <br />
              <strong>your privacy.</strong>
            </p>
            <span>
              <ShieldCheck /> Encrypted vault
            </span>
            <span>
              <Fingerprint /> Biometric unlock
            </span>
            <span>
              <Code2 /> 100% open source
            </span>
            <span>
              <WifiOff /> Offline by default
            </span>
          </div>
        </div>

        <section
          className="features-section container section-space"
          id="features"
          aria-labelledby="features-title"
        >
          <div className="section-heading">
            <div>
              <h2 id="features-title">
                Built to keep your
                <br />
                accounts secure.
              </h2>
            </div>
            <p>
              Strong security is only useful if it works for you. Aegis brings
              protection, portability, and a native Android experience together
              in one place.
            </p>
          </div>
          <div className="feature-grid">
            {features.map(({ icon: Icon, title, text, label, details }) => (
              <article className="feature-card" key={title}>
                <div className="feature-top">
                  <Icon size={30} strokeWidth={1.4} />
                </div>
                <p className="card-label">{label}</p>
                <h3>{title}</h3>
                <p>{text}</p>
                <ul className="feature-details">
                  {details.map((detail) => (
                    <li key={detail}>
                      <Check size={14} />
                      {detail}
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </section>

        <section
          className="open-source-section container"
          id="open-source"
          aria-labelledby="open-source-title"
        >
          <div className="source-copy">
            <p className="eyebrow">Open source</p>
            <h2 id="open-source-title">
              Security you can
              <br />
              <span>see for yourself.</span>
            </h2>
            <p>
              Aegis is developed in public. Anyone can read the source code,
              report an issue, or contribute an improvement. More than 13,000
              people have starred the project on GitHub.
            </p>
            <a href={github} className="text-link">
              Explore the code on GitHub <ArrowUpRight size={18} />
            </a>
            <a
              href={`${github}/blob/master/docs/vault.md`}
              className="security-design-link"
            >
              Read about our security design{" "}
              <ArrowUpRight size={13} aria-hidden="true" />
            </a>
          </div>
          <div className="source-project">
            <div className="repository-heading">
              <Github size={28} />
              <span>
                beemdevelopment <span>/ Aegis</span>
              </span>
              <span className="public-label">Public</span>
            </div>
            <p>
              A free, secure and open source app for Android to manage your
              2-step verification tokens.
            </p>
            <div className="repository-tags">
              <span>
                <span className="language-dot" /> Java
              </span>
              <span>
                <Code2 size={14} /> Open source
              </span>
              <span>
                <Star size={14} /> 13k+ stars
              </span>
            </div>
            <nav aria-label="Project resources">
              <a href={github}>
                Source code <ArrowUpRight size={17} />
              </a>
              <a href={`${github}/releases`}>
                Releases & changelog <ArrowUpRight size={17} />
              </a>
              <a href={`${github}/issues`}>
                Issues & feature requests <ArrowUpRight size={17} />
              </a>
              <a href="https://crowdin.com/project/aegis-authenticator">
                Help translate Aegis <ArrowUpRight size={17} />
              </a>
            </nav>
            <span className="repository-footer">
              <span className="status-dot" /> Community developed. Independently
              maintained.
            </span>
          </div>
        </section>

        <section
          className="getting-started container section-space"
          aria-labelledby="start-title"
        >
          <div className="section-heading">
            <div>
              <h2 id="start-title">Get started with Aegis.</h2>
            </div>
            <a href="#download" className="text-link">
              Download Aegis <ArrowRight size={17} />
            </a>
          </div>
          <div className="steps">
            <article>
              <span className="step-number">01</span>
              <div className="step-icon">
                <Smartphone />
              </div>
              <h3>Create your vault</h3>
              <p>
                Install Aegis and choose a strong password to protect your
                encrypted vault.
              </p>
            </article>
            <article>
              <span className="step-number">02</span>
              <div className="step-icon">
                <ScanLine />
              </div>
              <h3>Add your accounts</h3>
              <p>
                Scan a service's QR code to add an account, or import tokens
                from your old authenticator.
              </p>
            </article>
            <article>
              <span className="step-number">03</span>
              <div className="step-icon">
                <ShieldCheck />
              </div>
              <h3>Back up. Stay in control.</h3>
              <p>
                Set up automatic backups, then access your verification codes
                whenever you need them. Even offline.
              </p>
            </article>
          </div>
        </section>

        <ReviewWall />

        <section
          className="faq-section container section-space"
          id="faq"
          aria-labelledby="faq-title"
        >
          <div className="faq-heading">
            <h2 id="faq-title">Frequently asked questions</h2>
            <p>Everything else you need to know before making the switch.</p>
            <a className="text-link" href={`${github}/issues`}>
              Visit the issue tracker <ArrowUpRight size={16} />
            </a>
          </div>
          <div className="faq-list">
            {faqs.map((faq) => (
              <details key={faq.question}>
                <summary>
                  {faq.question}
                  <ChevronDown size={18} />
                </summary>
                <div className="faq-answer">{faq.answer}</div>
              </details>
            ))}
          </div>
        </section>

        <section
          className="download-section container"
          id="download"
          aria-labelledby="download-title"
        >
          <div className="download-symbol" aria-hidden="true">
            <img src="/aegis.svg" alt="" />
          </div>
          <h2 id="download-title">Get Aegis Authenticator.</h2>
          <p>
            Get Aegis Authenticator for Android. Free, open source, and built
            around you.
          </p>
          <div className="store-buttons">
            <a className="button" href={playStore}>
              <StoreIcon store="play" /> Get it on Google Play{" "}
              <ArrowUpRight size={16} />
            </a>
            <a className="button button-outline" href={fdroid}>
              <StoreIcon store="fdroid" /> F-Droid
            </a>
          </div>
          <a className="apk-link" href={`${github}/releases`}>
            Prefer an APK? Download from GitHub <ArrowUpRight size={13} />
          </a>
        </section>
      </main>

      <footer className="site-footer container">
        <div className="footer-main">
          <div>
            <a href="#" className="brand">
              <img src="/aegis.svg" alt="" width="30" height="27" />
              <span>Aegis</span>
            </a>
            <p>Independent security. Built for Android.</p>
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
              Created by <a href="https://github.com/alexbakker">Alex Bakker</a>{" "}
              and <a href="https://schattgen.nl">Michael Schattgen</a>.
            </p>
            <p>
              The independent developers behind{" "}
              <a href="https://github.com/beemdevelopment">Beem Development</a>.
            </p>
          </div>
          <span>Free. Open source. Independently built.</span>
          <a href="#" aria-label="Back to top">
            Back to top <ArrowDown size={13} />
          </a>
        </div>
      </footer>
    </div>
  );
}
