"use client";

import { useLanguage } from "./LanguageProvider";
import { HeroVideo } from "./HeroVideo";
import { SiteHeader } from "./SiteHeader";
import { MembershipDialog } from "./MembershipDialog";

// Photo and line icon for each programme, in programme order.
const PROGRAMME_VISUALS = [
  {
    src: "./assets/walking-together.webp",
    width: 1080,
    height: 1337,
    position: "50% 40%",
    icon: "M12 20s-7.5-4.6-7.5-10A4.2 4.2 0 0 1 12 7.4 4.2 4.2 0 0 1 19.500 10c0 5.400-7.500 10-7.500 10Z",
  },
  {
    src: "./assets/sisterhood.webp",
    width: 1080,
    height: 1506,
    position: "50% 20%",
    icon: "M4 17l5.500-5.500 3.500 3.500L20 8M15 8h5v5",
  },
  {
    src: "./assets/moments-of-joy.webp",
    width: 1080,
    height: 808,
    position: "50% 30%",
    icon: "M12 21v-9M12 13c0-4-2.500-6.500-7.500-6.500C4.500 10.500 7 13 12 13ZM12 11c0-4 2.500-7 7.500-7 0 4.500-2.500 7-7.500 7Z",
  },
];

export function HomePage() {
  const { content } = useLanguage();
  const {
    hero,
    sisterhood,
    about,
    youAreNotAlone,
    spirit,
    programmes,
    founder,
    connect,
    footer,
  } = content;

  return (
    <>
      <a className="skip-link" href="#main">
        {content.skipToContent}
      </a>

      <SiteHeader />

      <main id="main">
        {/* 1. Full-height Hero (#home) — Yas Oil hero composition with WBL walking-together.webp */}
        <section id="home" className="hero-section">
          <div className="hero-bg-wrap" aria-hidden="true">
            <img
              src={hero.image.src}
              alt=""
              width={hero.image.width}
              height={hero.image.height}
              className="hero-bg-img"
              fetchPriority="high"
              decoding="async"
            />
          </div>
          <HeroVideo />

          <div className="container-wide hero-content-wrap">
            <div className="hero-content">
              <p className="hero-eyebrow">{hero.eyebrow}</p>
              <h1 className="hero-heading">{hero.heading}</h1>
              <p className="hero-lead">{hero.lead}</p>
              <div className="hero-actions">
                <a className="btn btn-white" href="#programmes">
                  {content.header.nav.programmes}
                </a>
                <a className="btn btn-outline-light" href="#sisterhood">
                  {hero.secondaryCta}
                </a>
              </div>
              <p className="hero-roots">{hero.rootsNote}</p>
            </div>
          </div>
        </section>

        <div className="statement-band"><div className="container-wide"><p className="statement-text">{hero.quoteText}</p></div></div>

        <section id="about" className="section-pad">
          <div className="container-mid two-col-split">
            <figure className="media-figure">
              <div className="aspect-3-2 media-box">
                <img src={about.image.src} alt={about.image.alt} width={about.image.width}
                  height={about.image.height} className="cover-img object-top-balanced" loading="lazy" decoding="async" />
              </div>
              <figcaption className="media-caption-bar">
                <strong>{about.imageTitle}</strong><span>{about.imageSubtitle}</span>
              </figcaption>
            </figure>
            <div className="col-copy">
              <h2 className="section-heading">{about.heading}</h2>
              {about.paragraphs.map(paragraph => <p key={paragraph} className="body-text">{paragraph}</p>)}
              <div className="cta-row"><a className="btn btn-navy" href="#founder">{about.ctaLabel}</a></div>
            </div>
          </div>
        </section>

        {/* 4. Beyond Sisterhood (#sisterhood) — Yas Oil Differentiators split + Founding Circle form */}
        <section id="sisterhood" className="section-pad section-subtle">
          <div className="container-mid">
            <div className="sisterhood-intro">
              <div>
                <h2 className="sisterhood-title">{sisterhood.heading}</h2>
                <p className="sisterhood-lead">{sisterhood.subtitle}</p>
              </div>
              <div>
                {sisterhood.paragraphs.map((paragraph) => (
                  <p key={paragraph} className="body-text">
                    {paragraph}
                  </p>
                ))}
              </div>
            </div>

            <img
              src={sisterhood.image.src}
              alt={sisterhood.image.alt}
              width={sisterhood.image.width}
              height={sisterhood.image.height}
              className="sisterhood-photo"
              loading="lazy"
              decoding="async"
            />

            <dl className="sisterhood-list">
              <div>
                <dt>{sisterhood.highlights[0]}</dt>
                <dd>{youAreNotAlone.pillars[1].description}</dd>
              </div>
              <div>
                <dt>{sisterhood.highlights[1]}</dt>
                <dd>{youAreNotAlone.pillars[0].description}</dd>
              </div>
              <div>
                <dt>{sisterhood.highlights[2]}</dt>
                <dd>{spirit.cards[0].caption}</dd>
              </div>
            </dl>
            <div className="founding">
              <div className="founding-intro">
                <h3 className="founding-title">{sisterhood.founding.heading}</h3>
                <div>
                  <p className="schedule-box">{sisterhood.founding.openingSchedule}</p>
                  <p className="body-text">{sisterhood.founding.intro}</p>
                  <MembershipDialog />
                </div>
              </div>

              <div
                id="age-availability"
                className="age-grid"
                role="group"
                aria-label={sisterhood.founding.availabilityLabel}
              >
                {sisterhood.founding.ageGroups.map((group) => (
                  <div key={group.range} className="age-tile">
                    <span className="age-range">{group.range}</span>
                    <span className="age-cap">{group.capturedLabel}</span>
                  </div>
                ))}
              </div>
              <p className="captured-note">{sisterhood.founding.capturedStateNote}</p>
            </div>
          </div>
        </section>

        {/* 5. Programmes (#programmes) — Yas Oil "Our Services" light light cards */}
        <section id="programmes" className="section-pad">
          <div className="container-wide">
            <div className="section-header-center">
              <p className="eyebrow">{programmes.eyebrow}</p>
              <h2 className="section-heading">{programmes.heading}</h2>
              <p className="body-text centered-lead">{programmes.lead}</p>
            </div>

            <div className="programme-grid">
              {programmes.items.map((item, index) => {
                const visual = PROGRAMME_VISUALS[index];
                return (
                  <article key={item.href} className="programme-card">
                    <div className="programme-copy">
                      <svg className="programme-icon" viewBox="0 0 24 24" aria-hidden="true">
                        <path d={visual.icon} />
                      </svg>
                      <h3 className="card-heading">{item.title}</h3>
                      <p>{item.description}</p>
                      {item.href === "#connect" && <a href={item.href}>{item.ctaLabel}</a>}
                    </div>
                    <img
                      src={visual.src}
                      alt=""
                      width={visual.width}
                      height={visual.height}
                      style={{ objectPosition: visual.position }}
                      loading="lazy"
                      decoding="async"
                    />
                  </article>
                );
              })}
            </div>
          </div>
        </section>

        <section id="founder" className="founder-letter" aria-labelledby="founder-letter-heading">
          <figure className="founder-letter-composition">
            <img src="/assets/founder-cutout.webp" width={760} height={960}
              alt={founder.image.alt} loading="lazy" decoding="async" />
            <figcaption className="founder-letter-card">
              <h2 id="founder-letter-heading" className="eyebrow">{founder.eyebrow}</h2>
              <blockquote>{founder.quote}</blockquote>
              <strong>{founder.name}</strong>
              <span>{founder.role}</span>
            </figcaption>
          </figure>
        </section>
      </main>

      <footer id="connect" className="site-footer compact-footer">
        <div className="container-wide footer-strip">

          <p className="footer-signoff">{footer.tagline}</p>
          <div className="footer-reach"><h2>{footer.contactHeading}</h2>
          <nav className="footer-channels" aria-label={footer.contactHeading}>
            {[
              [connect.phoneHref, connect.callLabel, "M5 3h4l2 5-3 2a16 16 0 0 0 6 6l2-3 5 2v4c0 1-1 2-2 2C10 21 3 14 3 5c0-1 1-2 2-2Z"],
              [connect.emailHref, connect.emailLabel, "M3 5h18v14H3z M3 6l9 7 9-7"],
              [connect.privateCard.smsHref, connect.privateCard.smsLabel, "M3 4h18v13H9l-6 4V4z M7 9h10 M7 12h7"],
              [connect.facebookHref, connect.facebookLabel, "M14 22v-9h3l.5-4H14V7c0-1 .4-2 2-2h2V2h-3c-3 0-5 2-5 5v2H7v4h3v9"],
              [connect.instagramHref, connect.instagramLabel, "M7 2h10a5 5 0 0 1 5 5v10a5 5 0 0 1-5 5H7a5 5 0 0 1-5-5V7a5 5 0 0 1 5-5z M16 12a4 4 0 1 1-8 0 4 4 0 0 1 8 0z M17.5 6.5h.1"],
            ].map(([href,label,path]) => (
              <a key={href} href={href} aria-label={href === connect.phoneHref ? label + ": " + connect.phoneDisplay : href === connect.emailHref ? label + ": " + connect.emailDisplay : label} title={label}>
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d={path} /></svg>
                {href === connect.phoneHref && <span>{connect.phoneDisplay}</span>}
                {href === connect.emailHref && <span>{connect.emailDisplay}</span>}
              </a>
            ))}
          </nav>
          </div>
          <div className="footer-colophon">
            <small>{footer.copyright}</small>
            <a href="#home">{footer.backToTop} <span aria-hidden="true">↑</span></a>
          </div>
        </div>
      </footer>
    </>
  );
}
