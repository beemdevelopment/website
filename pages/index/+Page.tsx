import { useEffect, useState } from "react";
import {
  ArrowDown,
  ArrowDownToLine,
  ArrowRight,
  ArrowUpRight,
  Check,
  CheckCheck,
  ChevronDown,
  Code2,
  Fingerprint,
  Github,
  Heart,
  KeyRound,
  LockKeyhole,
  Menu,
  Moon,
  Palette,
  ScanLine,
  ShieldCheck,
  Smartphone,
  Sparkles,
  Star,
  Sun,
  WifiOff,
  X,
} from "lucide-react";
import { siGoogleplay, siFdroid } from "simple-icons/icons";
import HeroScreenshot from "../../assets/screenshots/hero.png";
import { reviews } from "../../data/reviews";
import "./App.css";

export { Page };

const github = "https://github.com/beemdevelopment/Aegis";
const playStore =
  "https://play.google.com/store/apps/details?id=com.beemdevelopment.aegis";
const fdroid = "https://f-droid.org/packages/com.beemdevelopment.aegis/";

const features = [
  {
    icon: LockKeyhole,
    title: "A vault. Not just an app.",
    text: "Keep your tokens encrypted at rest. Only you can open your vault with your password or biometric unlock.",
    label: "SECURE BY DESIGN",
    className: "vault-feature",
  },
  {
    icon: ArrowDownToLine,
    title: "Your tokens. Your choice.",
    text: "Switch phones, not authenticators. Import from other apps, export your tokens, and set up automatic backups.",
    label: "NO LOCK-IN",
    className: "backup-feature",
  },
  {
    icon: Palette,
    title: "Make yourself at home.",
    text: "Find your accounts at a glance with custom icons, groups, and flexible views. Light, dark, or Material You: make it yours.",
    label: "PERSONAL BY DEFAULT",
    className: "theme-feature",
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
        We build Aegis in our spare time and welcome your help. Report bugs and
        suggest features on <a href={`${github}/issues`}>GitHub</a>, contribute
        code or translations, or{" "}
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
      <header className="site-header">
        <div className="container header-inner">
          <a href="#" className="brand" aria-label="Aegis home">
            <img src="/aegis.svg" alt="" width="34" height="31" />
            <span>
              aegis<span className="brand-dot">.</span>
            </span>
          </a>
          <nav
            className={`main-nav${menuOpen ? " is-open" : ""}`}
            id="main-navigation"
            aria-label="Main navigation"
          >
            <a href="#features" onClick={() => setMenuOpen(false)}>
              Why Aegis?
            </a>
            <a href="#open-source" onClick={() => setMenuOpen(false)}>
              Open source <ArrowUpRight size={13} />
            </a>
            <a href="#faq" onClick={() => setMenuOpen(false)}>
              FAQs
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
              Get Aegis <ArrowDownToLine size={15} />
            </a>
            <button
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
              <span className="status-dot" /> OPEN SOURCE. ALWAYS.{" "}
              <ArrowUpRight size={13} />
            </a>
            <h1 id="hero-title">
              Your accounts.
              <br />
              Your keys.
              <br />
              <span>Your peace of mind.</span>
            </h1>
            <p className="hero-description">
              A little extra security. A lot less worry. Aegis is the free,
              secure, and open-source authenticator for Android that puts you in
              control.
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
            <div className="hero-footnote">
              <span>
                <Check size={14} /> Free forever
              </span>
              <span>
                <Check size={14} /> No ads
              </span>
              <span>
                <Check size={14} /> No account needed
              </span>
            </div>
          </div>
          <div className="hero-art">
            <div className="orbit orbit-one" />
            <div className="orbit orbit-two" />
            <span className="art-spark spark-one">+</span>
            <span className="art-spark spark-two">+</span>
            <div className="art-dot dot-one" />
            <div className="art-dot dot-two" />
            <div className="phone-halo" />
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
            <div className="security-badge">
              <span className="badge-icon">
                <ShieldCheck size={23} />
              </span>
              <span>
                <strong>Safe in your hands.</strong>
                <small>Encrypted. Private. Yours.</small>
              </span>
              <span className="badge-check">
                <Check size={12} />
              </span>
            </div>
            <div className="offline-tag">
              <WifiOff size={15} />
              <span>Works offline, too.</span>
            </div>
            <div className="art-caption">
              <span /> A LITTLE APP. A STRONGER DEFENSE.
            </div>
          </div>
        </section>

        <div className="trust-strip">
          <div className="container trust-inner">
            <p>
              Better security.
              <br />
              <strong>Zero compromises.</strong>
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
              <p className="eyebrow">SMALL APP. BIG PEACE OF MIND.</p>
              <h2 id="features-title">
                Everything you need.
                <br />
                Nothing you don't.
              </h2>
            </div>
            <p>
              Security shouldn't be complicated.
              <br />
              Just thoughtful features that work for you.
            </p>
          </div>
          <div className="feature-grid">
            {features.map(({ icon: Icon, title, text, label, className }) => (
              <article className={`feature-card ${className}`} key={title}>
                <div className="feature-illustration" aria-hidden="true">
                  {className === "vault-feature" ? (
                    <div className="vault-visual">
                      <div className="vault-lock">
                        <Fingerprint size={44} strokeWidth={1.3} />
                      </div>
                      <span>
                        <span className="status-dot" /> Vault unlocked{" "}
                        <CheckCheck size={15} />
                      </span>
                    </div>
                  ) : className === "backup-feature" ? (
                    <div className="backup-visual">
                      <div>
                        <span className="file-icon">
                          <KeyRound size={20} />
                        </span>
                        <span>
                          <strong>aegis-backup.json</strong>
                          <small>Your next fresh start, sorted.</small>
                        </span>
                        <span className="backup-check">
                          <Check size={15} />
                        </span>
                      </div>
                      <span className="backup-caption">
                        <Check size={12} /> Backed up. Breathe easy.
                      </span>
                    </div>
                  ) : (
                    <div className="theme-visual">
                      <div className="mini-token">
                        <span className="mini-service">G</span>
                        <span>
                          <small>Personal</small>
                          <strong>482 019</strong>
                        </span>
                      </div>
                      <div className="color-swatches">
                        <span />
                        <span />
                        <span />
                        <span />
                        <span>
                          <Check size={14} />
                        </span>
                      </div>
                    </div>
                  )}
                </div>
                <p className="card-label">
                  <Icon size={14} />
                  {label}
                </p>
                <h3>{title}</h3>
                <p>{text}</p>
              </article>
            ))}
          </div>
        </section>

        <section
          className="open-source-section container"
          id="open-source"
          aria-labelledby="open-source-title"
        >
          <div className="source-art" aria-hidden="true">
            <div className="source-orbit" />
            <div className="source-logo">
              <Github size={67} strokeWidth={1.2} />
            </div>
            <span className="source-float source-float-one">
              <Code2 size={22} />
            </span>
            <span className="source-float source-float-two">
              <Heart size={19} />
            </span>
            <span className="source-label">BUILT IN THE OPEN.</span>
          </div>
          <div className="source-copy">
            <p className="eyebrow">NOT A BLACK BOX.</p>
            <h2 id="open-source-title">
              Trust is good.
              <br />
              <span>Open source is better.</span>
            </h2>
            <p>
              Your security should never be a secret. Our code is public for
              anyone to inspect, improve, and learn from. Built by people who
              care, for people who care.
            </p>
            <a href={github} className="text-link">
              Explore the code on GitHub <ArrowUpRight size={18} />
            </a>
          </div>
          <div className="source-corner" aria-hidden="true">
            <Sparkles size={26} />
          </div>
        </section>

        <section
          className="getting-started container section-space"
          aria-labelledby="start-title"
        >
          <div className="section-heading">
            <div>
              <p className="eyebrow">LESS FRICTION. MORE PROTECTION.</p>
              <h2 id="start-title">A safer day starts here.</h2>
            </div>
            <a href="#download" className="text-link">
              Let's get you set up <ArrowRight size={17} />
            </a>
          </div>
          <div className="steps">
            <article>
              <span className="step-number">01</span>
              <div className="step-icon">
                <Smartphone />
              </div>
              <h3>Make yourself secure.</h3>
              <p>
                Download Aegis and create your encrypted vault. Your password
                keeps the keys.
              </p>
            </article>
            <article>
              <span className="step-number">02</span>
              <div className="step-icon">
                <ScanLine />
              </div>
              <h3>Scan. Add. Sorted.</h3>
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
              <h3>Go on with your day.</h3>
              <p>
                Get your verification codes in a tap. Set up a backup, and make
                peace of mind a habit.
              </p>
            </article>
          </div>
        </section>

        <section
          className="reviews-section"
          id="reviews"
          aria-labelledby="reviews-title"
        >
          <div className="container">
            <div className="reviews-heading">
              <p className="eyebrow">A LITTLE LOVE FROM OUR COMMUNITY</p>
              <h2 id="reviews-title">Don't just take our word for it.</h2>
            </div>
            <div className="review-grid">
              {[reviews[0], reviews[9], reviews[11]].map((review) => (
                <figure className="review-card" key={review.text}>
                  <div className="review-stars" aria-label="5 out of 5 stars">
                    {Array.from({ length: 5 }, (_, i) => (
                      <Star key={i} size={14} fill="currentColor" />
                    ))}
                  </div>
                  <blockquote>{review.text}</blockquote>
                  <figcaption>
                    <span className="review-avatar">
                      <Heart size={15} />
                    </span>
                    <span>
                      Aegis user
                      <small>
                        Google Play review &middot; {review.date.getFullYear()}
                      </small>
                    </span>
                    <StoreIcon store="play" />
                  </figcaption>
                </figure>
              ))}
            </div>
          </div>
        </section>

        <section
          className="faq-section container section-space"
          id="faq"
          aria-labelledby="faq-title"
        >
          <div className="faq-heading">
            <p className="eyebrow">A FEW GOOD QUESTIONS</p>
            <h2 id="faq-title">A little clarity.</h2>
            <p>
              Still curious about something?
              <br />
              We're happy to help.
            </p>
            <a className="text-link" href={`${github}/issues`}>
              Talk to us <ArrowUpRight size={16} />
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
          <p className="eyebrow">YOUR DIGITAL LIFE. BETTER PROTECTED.</p>
          <h2 id="download-title">
            Keep your keys.
            <br />
            Lose the worry.
          </h2>
          <p>
            A little extra security is a good thing.
            <br />
            Start with Aegis. Free, today and always.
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
          <span
            className="download-decoration decoration-one"
            aria-hidden="true"
          >
            +
          </span>
          <span
            className="download-decoration decoration-two"
            aria-hidden="true"
          >
            +
          </span>
        </section>
      </main>

      <footer className="site-footer container">
        <div className="footer-main">
          <div>
            <a href="#" className="brand">
              <img src="/aegis.svg" alt="" width="30" height="27" />
              <span>
                aegis<span className="brand-dot">.</span>
              </span>
            </a>
            <p>Your keys. In good hands. Yours.</p>
          </div>
          <nav aria-label="Footer navigation">
            <a href={github}>
              GitHub <ArrowUpRight size={13} />
            </a>
            <a href="/privacy">Privacy policy</a>
            <a href="mailto:beemdevelopment+support@gmail.com">Get in touch</a>
            <a href="https://www.buymeacoffee.com/beemdevelopment">
              Buy us a coffee <Heart size={13} />
            </a>
          </nav>
        </div>
        <div className="footer-bottom">
          <p>
            Made with care by{" "}
            <a href="https://github.com/beemdevelopment">Beem Development</a>.
          </p>
          <span>Free. Open source. Independently built.</span>
          <a href="#" aria-label="Back to top">
            Back to top <ArrowDown size={13} />
          </a>
        </div>
      </footer>
    </div>
  );
}
