import { useEffect, useRef, useState } from "react";

const academyName = "Abdelrhman Amr Academy";
const academySeal = "/images/academy-seal.svg";
const sections = [
  { id: "about", label: "About" },
  { id: "programs", label: "Programs" },
  { id: "community", label: "Community" },
] as const;

const socialProfiles = [
  { id: "instagram", label: "Instagram", href: "https://www.instagram.com/abdelrhman_amr23/" },
  { id: "youtube", label: "YouTube", href: "https://www.youtube.com/channel/UCYcQKT3ZdpESOziBJLB1UVg" },
  { id: "tiktok", label: "TikTok", href: "https://www.tiktok.com/@abdelrhman_amr23" },
  { id: "facebook", label: "Facebook", href: "https://www.facebook.com/Dr.Abdelrhmanamr" },
] as const;

const programs = [
  {
    id: "courses",
    title: "Online Courses",
    summary: "Structured study in awareness and intentional living.",
    details: "Work through recorded lessons that examine personal values and how to put them into practice.",
    linkLabel: "Browse Online Courses",
    href: "https://abdelrahmanamr-academy.com/en/course-category/training-sessions/",
  },
  {
    id: "audio",
    title: "Guided Audio Sessions",
    summary: "Focused sessions for listening and reflection.",
    details: "Explore topics such as gratitude and self-discovery through guided recordings.",
    linkLabel: "Browse Audio Sessions",
    href: "https://abdelrahmanamr-academy.com/en/course-category/audio-sessions/",
  },
  {
    id: "books",
    title: "Books & Reading",
    summary: "Longer-form study at your own pace.",
    details: "Explore our published titles for further reading and independent study.",
    linkLabel: "Browse Books",
    href: "https://abdelrahmanamr-academy.com/en/course-category/books/",
  },
] as const;

const whatsapp = (message: string) => `https://wa.me/201009766955?text=${encodeURIComponent(message)}`;
const courseInquiry = whatsapp(`Hello ${academyName}. Could you share details about available courses and enrollment?`);
const communityInquiry = whatsapp(`Hello ${academyName}. How can learners stay in touch about upcoming programs?`);

type IconName = "arrow-right" | "arrow-up-right" | "arrow-up" | "menu" | "close" | "plus" | "whatsapp";

function Icon({ name }: { name: IconName }) {
  if (name === "whatsapp") {
    return (
      <svg aria-hidden="true" viewBox="0 0 24 24" fill="currentColor">
        <path d="M12.04 2a9.84 9.84 0 0 0-8.49 14.79L2.16 22l5.33-1.4A9.85 9.85 0 1 0 12.04 2Zm0 18.02a8.14 8.14 0 0 1-4.16-1.14l-.3-.18-3.16.83.84-3.07-.2-.32a8.2 8.2 0 1 1 6.98 3.88Zm4.49-6.14c-.24-.12-1.46-.72-1.68-.8s-.39-.12-.56.12c-.16.25-.63.8-.78.96-.14.17-.28.19-.53.07s-1.04-.39-1.98-1.23a7.4 7.4 0 0 1-1.37-1.7c-.14-.25-.01-.38.11-.5.11-.11.25-.29.37-.43.12-.15.16-.25.24-.41.08-.17.04-.31-.02-.43-.06-.13-.56-1.34-.76-1.83-.2-.48-.4-.41-.56-.42h-.47c-.17 0-.43.06-.66.31-.22.25-.86.84-.86 2.05s.88 2.38 1 2.55c.13.16 1.74 2.65 4.21 3.72.59.26 1.04.4 1.4.51.59.19 1.13.17 1.56.1.47-.07 1.46-.59 1.67-1.16.2-.58.2-1.07.14-1.17-.06-.1-.22-.16-.47-.28Z" />
      </svg>
    );
  }

  const paths = {
    "arrow-right": "M4 12h15m-6-6 6 6-6 6",
    "arrow-up-right": "M6 18 18 6M7 6h11v11",
    "arrow-up": "M12 20V5m-6 6 6-6 6 6",
    menu: "M4 8h16M4 16h16",
    close: "m6 6 12 12M18 6 6 18",
    plus: "M5 12h14",
  };

  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.55" strokeLinecap="round" strokeLinejoin="round">
      <path d={paths[name]} />
      {name === "plus" && <path className="plus-vertical" d="M12 5v14" />}
    </svg>
  );
}

function Brand({ onClick }: { onClick?: () => void }) {
  return (
    <a className="brand" href="#top" onClick={onClick} aria-label={`${academyName}, back to top`}>
      <img className="brand-seal" src={academySeal} width="48" height="48" alt="" />
      <span className="brand-wordmark">
        Abdelrhman Amr
        <span>Academy</span>
      </span>
    </a>
  );
}

function SocialIcon({ platform }: { platform: (typeof socialProfiles)[number]["id"] }) {
  switch (platform) {
    case "instagram":
      return (
        <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9">
          <rect x="3" y="3" width="18" height="18" rx="5" />
          <circle cx="12" cy="12" r="4" />
          <circle cx="17.4" cy="6.7" r="1.18" fill="currentColor" stroke="none" />
        </svg>
      );
    case "youtube":
      return (
        <svg aria-hidden="true" viewBox="0 0 24 24">
          <path fill="#ff414b" d="M23.1 7.2a2.9 2.9 0 0 0-2.04-2.05C19.26 4.67 12 4.67 12 4.67s-7.26 0-9.06.48A2.9 2.9 0 0 0 .9 7.2C.42 9.02.42 12 .42 12s0 2.98.48 4.8a2.9 2.9 0 0 0 2.04 2.05c1.8.48 9.06.48 9.06.48s7.26 0 9.06-.48a2.9 2.9 0 0 0 2.04-2.05c.48-1.82.48-4.8.48-4.8s0-2.98-.48-4.8Z" />
          <path fill="#fff" d="m9.7 15.35 6-3.35-6-3.35v6.7Z" />
        </svg>
      );
    case "tiktok":
      return (
        <svg aria-hidden="true" viewBox="-1 -1 26 26" fill="currentColor">
          <path d="M12.53.02c1.3-.02 2.6-.01 3.9-.02.08 1.53.63 3.09 1.75 4.17 1.12 1.11 2.7 1.62 4.24 1.79v4.03c-1.44-.05-2.89-.35-4.2-.97-.57-.26-1.1-.59-1.62-.93-.01 2.92.01 5.84-.02 8.75-.08 1.4-.54 2.79-1.35 3.94-1.31 1.92-3.58 3.17-5.91 3.21-1.43.08-2.86-.31-4.08-1.03-2.02-1.19-3.44-3.37-3.65-5.71-.02-.5-.03-1-.01-1.49.18-1.9 1.12-3.72 2.58-4.96 1.66-1.44 3.98-2.13 6.15-1.72.02 1.48-.04 2.96-.04 4.44-.99-.32-2.15-.23-3.02.37-.63.41-1.11 1.04-1.36 1.75-.21.51-.15 1.07-.14 1.61.24 1.64 1.82 3.02 3.5 2.87 1.12-.01 2.19-.66 2.77-1.61.19-.33.4-.67.41-1.06.1-1.79.06-3.57.07-5.36.01-4.03-.01-8.05.03-12.07Z" />
        </svg>
      );
    case "facebook":
      return (
        <svg aria-hidden="true" viewBox="0 0 24 24">
          <circle cx="12" cy="12" r="10.75" fill="#2d7bf5" />
          <path fill="#fff" d="M10.44 22.6v-8.11h-2.3v-2.8h2.3V9.55c0-2.56 1.52-3.97 3.86-3.97 1.12 0 2.09.08 2.37.12v2.75h-1.62c-1.27 0-1.51.6-1.51 1.48v1.76h2.9l-.38 2.8h-2.52v8.11a10.82 10.82 0 0 1-3.1 0Z" />
        </svg>
      );
  }
}

function SocialBar() {
  return (
    <nav className="social-bar" aria-label="Academy social media">
      <span className="social-bar-label" aria-hidden="true">Follow the Academy</span>
      <ul className="social-bar-links" role="list">
        {socialProfiles.map(({ id, label, href }) => (
          <li key={id}>
            <a className={`social-link social-link--${id}`} href={href} target="_blank" rel="noopener noreferrer">
              <SocialIcon platform={id} />
              <span>{label}</span>
              <span className="sr-only"> (opens in a new tab)</span>
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}

function SectionLabel({ children }: { children: string }) {
  return <p className="section-label">{children}</p>;
}

function usePageMotion() {
  const [activeSection, setActiveSection] = useState<string>();

  useEffect(() => {
    const targets = sections.map(({ id }) => document.getElementById(id)).filter((element) => element !== null).reverse();
    let frame = 0;

    const update = () => {
      frame = 0;
      const readingLine = Math.min(250, window.innerHeight * 0.32);
      const nearBottom = window.scrollY > 0 && window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 8;
      const current = targets.find((element) => element.getBoundingClientRect().top <= readingLine);
      setActiveSection(nearBottom ? "community" : current?.id);
    };

    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);

    const revealTargets = document.querySelectorAll<HTMLElement>("[data-reveal]");
    let observer: IntersectionObserver | undefined;
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

    if ("IntersectionObserver" in window && !reduceMotion.matches) {
      observer = new IntersectionObserver((entries, instance) => {
        entries.forEach(({ isIntersecting, target }) => {
          if (!isIntersecting) return;
          target.classList.remove("reveal-pending");
          instance.unobserve(target);
        });
      }, { rootMargin: "0px 0px 35px 0px" });

      revealTargets.forEach((target) => {
        if (target.getBoundingClientRect().top <= window.innerHeight + 24) return;
        target.classList.add("reveal-pending");
        observer?.observe(target);
      });
    }

    return () => {
      if (frame) cancelAnimationFrame(frame);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      observer?.disconnect();
      revealTargets.forEach((target) => target.classList.remove("reveal-pending"));
    };
  }, []);

  return activeSection;
}

export default function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [expandedProgram, setExpandedProgram] = useState<string>();
  const menuButton = useRef<HTMLButtonElement>(null);
  const activeSection = usePageMotion();

  useEffect(() => {
    if (!menuOpen) return;

    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMenuOpen(false);
        menuButton.current?.focus();
      }
    };
    const desktop = window.matchMedia("(min-width: 881px)");
    const closeOnDesktop = () => {
      if (desktop.matches) setMenuOpen(false);
    };

    window.addEventListener("keydown", closeOnEscape);
    desktop.addEventListener("change", closeOnDesktop);
    return () => {
      window.removeEventListener("keydown", closeOnEscape);
      desktop.removeEventListener("change", closeOnDesktop);
    };
  }, [menuOpen]);

  const closeMenu = () => setMenuOpen(false);

  return (
    <div id="top" className="site">
      <a className="skip-link" href="#main-content">Skip to content</a>

      <header className="site-header">
        <div className="shell header-inner">
          <Brand onClick={closeMenu} />

          <button ref={menuButton} className="menu-toggle" type="button" aria-expanded={menuOpen} aria-controls="site-navigation" aria-label={menuOpen ? "Close navigation" : "Open navigation"} onClick={() => setMenuOpen(!menuOpen)}>
            <Icon name={menuOpen ? "close" : "menu"} />
          </button>

          <nav id="site-navigation" className="site-nav" aria-label="Main navigation" data-open={menuOpen}>
            {sections.map(({ id, label }) => (
              <a className="nav-link" key={id} href={`#${id}`} aria-current={activeSection === id ? "location" : undefined} onClick={closeMenu}>
                {label}
              </a>
            ))}
            <a className="button button-outline mobile-inquiry" href={courseInquiry} target="_blank" rel="noopener noreferrer" onClick={closeMenu}>
              <Icon name="whatsapp" />
              Course Inquiries
            </a>
          </nav>

          <a className="button button-outline desktop-inquiry" href={courseInquiry} target="_blank" rel="noopener noreferrer">
            <Icon name="whatsapp" />
            Course Inquiries
          </a>
        </div>
      </header>

      <main id="main-content" tabIndex={-1}>
        <section className="hero" aria-labelledby="hero-title">
          <picture>
            <source media="(max-width: 740px)" srcSet="/images/academy-study-mobile.webp" />
            <img className="hero-image" src="/images/academy-study.webp" width="1680" height="720" alt="" fetchPriority="high" />
          </picture>

          <div className="shell hero-inner">
            <div className="hero-copy">
              <SectionLabel>Online Learning Academy</SectionLabel>
              <h1 id="hero-title" className="hero-title">
                <span>Abdelrhman Amr</span>{" "}
                <em>Academy</em>
              </h1>
              <p className="hero-subtitle">Academy for <span>Conscious Living</span> <span>&amp; Deep Reflection</span></p>
              <a className="button button-gold hero-action" href="#programs">
                Explore Our Programs
                <Icon name="arrow-right" />
              </a>
            </div>
          </div>

          <div className="hero-seal">
            <div className="seal-mount">
              <img src={academySeal} width="1254" height="1254" alt={`${academyName} seal`} />
            </div>
          </div>
        </section>

        <section id="about" className="about" aria-labelledby="about-title" tabIndex={-1}>
          <div className="shell about-inner">
            <div className="about-copy" data-reveal>
              <SectionLabel>About the Academy</SectionLabel>
              <h2 id="about-title" className="section-title">Learning with <em>intention.</em></h2>
              <p>Our Academy offers a structured space to examine habits, values, and the choices that shape everyday life. Our methodology brings together focused study, guided reflection, and practical exercises.</p>
            </div>

            <figure className="about-figure" data-reveal>
              <img src="/images/reflective-practice.webp" width="1140" height="570" alt="An open study journal and fountain pen on sunlit stone" decoding="sync" />
            </figure>
          </div>
        </section>

        <section id="programs" className="programs" aria-labelledby="programs-title" tabIndex={-1}>
          <div className="shell programs-inner">
            <div className="programs-heading" data-reveal>
              <div>
                <SectionLabel>Our Programs</SectionLabel>
                <h2 id="programs-title" className="section-title">Ways to <em>learn.</em></h2>
              </div>
              <p>Study at your own pace through courses, audio sessions, and books.</p>
            </div>

            <div className="program-list" data-reveal>
              {programs.map((program, index) => {
                const expanded = expandedProgram === program.id;
                return (
                  <div className="program-row" key={program.id} data-expanded={expanded}>
                    <h3>
                      <button className="program-toggle" type="button" id={`program-${program.id}`} aria-expanded={expanded} aria-controls={`details-${program.id}`} aria-labelledby={`title-${program.id}`} aria-describedby={`summary-${program.id}`} onClick={() => setExpandedProgram(expanded ? undefined : program.id)}>
                        <span className="program-number" aria-hidden="true">0{index + 1}</span>
                        <span className="program-title" id={`title-${program.id}`}>{program.title}</span>
                        <span className="program-summary" id={`summary-${program.id}`}>{program.summary}</span>
                        <span className="program-icon"><Icon name="plus" /></span>
                      </button>
                    </h3>
                    <div className="program-panel" id={`details-${program.id}`} aria-labelledby={`program-${program.id}`} role="region" inert={!expanded}>
                      <div>
                        <div className="program-details">
                          <p>{program.details}</p>
                          <a className="text-link" href={program.href} target="_blank" rel="noopener noreferrer">{program.linkLabel}<Icon name="arrow-up-right" /></a>
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        <section id="community" className="community" aria-labelledby="community-title" tabIndex={-1}>
          <svg className="community-engraving" aria-hidden="true" viewBox="0 0 510 535" fill="none" stroke="currentColor">
            <path d="M1 535V263C1 122.7 114.7 9 255 9s254 113.7 254 254v272" />
            <path d="M26 535V263C26 136.5 128.5 34 255 34s229 102.5 229 229v272" />
            <path d="M51 535V263C51 150.3 142.3 59 255 59s204 91.3 204 204v272" />
            <path d="M76 535V263C76 164.1 156.1 84 255 84s179 80.1 179 179v272" />
            <path d="M101 535V263c0-85.1 68.9-154 154-154s154 68.9 154 154v272" />
          </svg>

          <div className="shell community-inner" data-reveal>
            <div className="community-copy">
              <SectionLabel>Our Community</SectionLabel>
              <h2 id="community-title" className="section-title">Make space for <em>shared reflection.</em></h2>
              <p>Connect with our Academy for help choosing a program or learning about upcoming opportunities.</p>
            </div>
            <div className="community-actions">
              <a className="button button-dark-outline" href={communityInquiry} target="_blank" rel="noopener noreferrer">
                <Icon name="whatsapp" />
                Connect on WhatsApp
                <Icon name="arrow-up-right" />
              </a>
              <a className="text-link" href="mailto:contact@abdelrahman-amr.com">Email the Academy</a>
            </div>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <div className="shell footer-inner">
          <Brand />
          <p>&copy; {new Date().getFullYear()} {academyName}.</p>
          <a className="top-link" href="#top">Back to Top<Icon name="arrow-up" /></a>
        </div>
      </footer>

      <SocialBar />
    </div>
  );
}