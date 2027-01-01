"use client";

import { FEATURES } from "@/data/features";
import type { GalleryItem } from "@/data/gallery";
import { AGE_GROUPS, WHATSAPP_NUMBER, whatsappLink } from "@/data/site-config";
import { SPECIAL_MESSAGE, SPECIAL_MESSAGE_WORDS } from "@/data/special-message";
import { MeditationForm, OpinionForm, StoryForm } from "./Forms";
import { Gallery } from "./Gallery";
import { formatDate, HeroQuote } from "./HeroQuote";
import { HeroVideo } from "./HeroVideo";
import { useLanguage } from "./LanguageProvider";
import { ScrollWords } from "./ScrollWords";
import { SiteHeader } from "./SiteHeader";
import { SocialIcon, SocialLinks, SOCIAL_NETWORKS } from "./SocialLinks";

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

// Drawings for the You Are Not Alone activities, in the same order.
const ACTIVITY_DRAWINGS = [
  // People sitting in a circle
  <g key="circle">
    <circle className="tint" cx="48" cy="48" r="20" />
    <circle cx="48" cy="14" r="9" />
    <circle cx="77.500" cy="31" r="9" />
    <circle cx="77.500" cy="65" r="9" />
    <circle cx="48" cy="82" r="9" />
    <circle cx="18.500" cy="65" r="9" />
    <circle cx="18.500" cy="31" r="9" />
  </g>,
  // Sun going down over still water
  <g key="quiet">
    <path className="tint" d="M20 52a28 28 0 0 1 56 0Z" />
    <path className="line" d="M8 52h80M20 66h56M34 80h28" />
  </g>,
  // One person resting on another's shoulder
  <g key="shoulder">
    <circle className="tint" cx="35" cy="37" r="12" />
    <path className="tint" d="M8 86c0-20 10-32 25-32s25 12 25 32Z" />
    <circle cx="57" cy="23" r="13" />
    <path d="M40 86V62c0-13 8-21 20-21s28 11 28 31v14Z" />
  </g>,
];

export function HomePage({
  buildDate,
  gallery,
}: {
  buildDate: string;
  gallery: GalleryItem[];
}) {
  const { content, language } = useLanguage();
  const labels = FEATURES[language];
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
  const { privateCard } = connect;
  const message = SPECIAL_MESSAGE_WORDS[language];
  const whatsappHref = whatsappLink(labels.whatsapp.greeting);

  const spiritPanels = [
    { card: spirit.cards[0], photo: labels.spirit.sisterhood, position: "50% 20%" },
    { card: spirit.cards[1], photo: labels.spirit.rest, position: "60% 20%" },
    { card: spirit.cards[2], photo: labels.spirit.joy, position: "43% 50%" },
  ];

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
            <HeroQuote buildDate={buildDate} />
          </div>
        </section>

        <div className="statement-band"><div className="container-wide"><p className="statement-text">{hero.quoteText}</p></div></div>

        <section id="about" className="section-pad">
          <div className="container-wide about-grid">
            <div className="about-card">
              <figure>
                <img src={about.image.src} alt={about.image.alt} width={about.image.width}
                  height={about.image.height} loading="lazy" decoding="async" />
                <figcaption>
                  <strong>{about.imageTitle}</strong> {about.imageSubtitle}
                </figcaption>
              </figure>
              <div>
              <h2 className="section-heading">{about.heading}</h2>
              {about.paragraphs.map(paragraph => <p key={paragraph} className="body-text">{paragraph}</p>)}
              <p className="registration">{labels.registration}</p>
              <div className="cta-row"><a className="btn btn-navy" href="#founder">{about.ctaLabel}</a></div>
              </div>
            </div>

            <figure className="special-message">
              <p className="message-label">
                <strong>{message.label}</strong>
                <time dateTime={SPECIAL_MESSAGE.date}>
                  {formatDate(SPECIAL_MESSAGE.date, language)}
                </time>
              </p>
              <blockquote>
                {message.text} <em>{message.highlight}</em>
              </blockquote>
              <figcaption>
                <strong>{SPECIAL_MESSAGE.author}</strong>
                {founder.role}
              </figcaption>
              <span className="message-portrait">
                <img src="./assets/founder-cutout.webp" alt={founder.image.alt}
                  width={760} height={960} loading="lazy" decoding="async" />
              </span>
            </figure>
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
                  <MeditationForm />
                </div>
              </div>

              <div
                id="age-availability"
                className="age-grid is-three"
                role="group"
                aria-label={sisterhood.founding.availabilityLabel}
              >
                {AGE_GROUPS.map((group) => (
                  <div key={group} className="age-tile">
                    <span className="age-range">{group}</span>
                    <span className="age-cap">{sisterhood.founding.perGroupLabel}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section id="you-are-not-alone" className="section-pad">
          <div className="container-mid">
            <div className="alone-top">
              <div>
                <p className="eyebrow">{youAreNotAlone.eyebrow}</p>
                <h2 className="section-heading">
                  {youAreNotAlone.headingLines.join(" ")}
                </h2>
                <p className="alone-text">{youAreNotAlone.description}</p>
                <a className="btn btn-navy" href="#connect">
                  {youAreNotAlone.ctaLabel}
                </a>
              </div>
              <div className="alone-photo">
                <img
                  src="./assets/listening.webp"
                  alt={labels.listeningAlt}
                  width={1080}
                  height={640}
                  loading="lazy"
                  decoding="async"
                />
                <p className="alone-bubble">{youAreNotAlone.subtitle}</p>
              </div>
            </div>

            <ul className="alone-activities">
              {youAreNotAlone.pillars.map((pillar, index) => (
                <li key={pillar.title}>
                  <svg viewBox="0 0 96 96" aria-hidden="true">
                    {ACTIVITY_DRAWINGS[index]}
                  </svg>
                  <div>
                    <h3>{pillar.title}</h3>
                    <p>{pillar.description}</p>
                  </div>
                </li>
              ))}
            </ul>
            <p className="alone-note">{youAreNotAlone.statusNote}</p>
          </div>
        </section>

        <section id="spirit" className="section-pad spirit-section">
          <div className="container-wide">
            <div className="spirit-head">
              <div>
                <p className="eyebrow">{spirit.eyebrow}</p>
                <h2 className="section-heading">
                  <ScrollWords key={language} text={spirit.heading} />
                </h2>
              </div>
              <p>{spirit.lead}</p>
            </div>
            <ul className="spirit-panels">
              {spiritPanels.map(({ card, photo, position }) => (
                <li key={photo.src}>
                  <img
                    src={photo.src}
                    alt={photo.alt}
                    width={photo.width}
                    height={photo.height}
                    style={{ objectPosition: position }}
                    loading="lazy"
                    decoding="async"
                  />
                  <div>
                    <h3>{card.title}</h3>
                    <p>{card.caption}</p>
                  </div>
                </li>
              ))}
            </ul>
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
                      <a href={item.href}>{item.ctaLabel}</a>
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

            <article id="share-your-story" className="story-feature">
              <div className="story-copy">
                <h3 className="section-heading">{labels.story.title}</h3>
                <p className="story-about">{programmes.items[2].title}</p>
                <p>{labels.story.lead}</p>
                <StoryForm />
                <p className="story-promise">{labels.story.promise}</p>
              </div>
              <img
                src="./assets/story-portrait.webp"
                alt={labels.story.portraitAlt}
                width={942}
                height={980}
                loading="lazy"
                decoding="async"
              />
            </article>
          </div>
        </section>

        <section id="gallery" className="section-pad gallery-section">
          <Gallery items={gallery} />
        </section>

        <section
          id="founder"
          className="founder-stage"
          aria-labelledby="founder-heading"
        >
          <div className="container-wide founder-stage-layout">
            <img
              src="./assets/founder-seated.webp"
              alt={founder.image.alt}
              width={715}
              height={1401}
              loading="lazy"
              decoding="async"
            />
            <figure>
              <h2 id="founder-heading">{founder.eyebrow}</h2>
              <blockquote>{founder.quote}</blockquote>
              <figcaption>
                <strong>{founder.name}</strong>
                {founder.role}
              </figcaption>
            </figure>
          </div>
        </section>

        <section id="connect" className="section-pad connect-section">
          <div className="container-wide">
            <div className="connect-top">
              <div className="connect-info">
                <h2 className="section-heading">{connect.heading}</h2>
                <p className="body-text">{connect.lead}</p>
                <dl>
                  <div>
                    <dt>{labels.whatsapp.label}</dt>
                    <dd>
                      <a href={whatsappHref} target="_blank" rel="noopener noreferrer">
                        {WHATSAPP_NUMBER}
                      </a>
                      <small>{labels.whatsapp.note}</small>
                    </dd>
                  </div>
                  <div>
                    <dt>{connect.emailLabel}</dt>
                    <dd>
                      <a href={connect.emailHref}>{connect.emailDisplay}</a>
                    </dd>
                  </div>
                </dl>
                <SocialLinks />
              </div>

              <aside className="opinion-card">
                <div>
                  <h3>{labels.opinion.cardTitle}</h3>
                  <p>{labels.opinion.cardLead}</p>
                  <OpinionForm />
                </div>
                <img
                  src="./assets/founder-welcome.webp"
                  alt={labels.opinion.portraitAlt}
                  width={678}
                  height={794}
                  loading="lazy"
                  decoding="async"
                />
              </aside>
            </div>

            <div className="listen">
              <div>
                <h3>{privateCard.heading}</h3>
                <p className="body-text">{privateCard.lead}</p>
                <div className="listen-actions">
                  <a
                    className="btn btn-navy"
                    href={whatsappHref}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    {labels.whatsapp.button}
                  </a>
                  <a className="btn btn-outline-navy" href={privateCard.emailHref}>
                    {privateCard.emailLabel}
                  </a>
                </div>
                <p className="listen-note">{privateCard.bookingStatus}</p>
              </div>
              <div className="listen-details">
                <details>
                  <summary>{privateCard.notPublicTitle}</summary>
                  <p>{privateCard.notPublicBody}</p>
                </details>
                <details>
                  <summary>{privateCard.peerSupportSummary}</summary>
                  <p>{privateCard.peerSupportDetails}</p>
                </details>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer id="footer" className="site-footer compact-footer">
        <div className="container-wide footer-strip">

          <div className="footer-signoff">
            <p>{footer.tagline}</p>
            <p className="footer-words" lang="sw">
              {footer.mottoLines[0]}
              <br />
              {footer.mottoLines[1]}
            </p>
          </div>
          <div className="footer-reach"><h2>{footer.contactHeading}</h2>
          <nav className="footer-channels" aria-label={footer.contactHeading}>
            <a
              className="footer-contact"
              href={whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
            >
              <SocialIcon name="whatsapp" />
              <span>
                {WHATSAPP_NUMBER}
                <small>
                  {labels.whatsapp.label}. {labels.whatsapp.note}
                </small>
              </span>
            </a>
            <a className="footer-contact" href={connect.emailHref}>
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M3 5h18v14H3z M3 6l9 7 9-7" />
              </svg>
              <span>{connect.emailDisplay}</span>
            </a>
            {SOCIAL_NETWORKS.map((network) => (
              <a
                key={network.id}
                href={network.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${network.name} (${labels.newTab})`}
                title={network.name}
              >
                <SocialIcon name={network.id} />
              </a>
            ))}
          </nav>
          </div>
          <div className="footer-colophon">
            <small>{footer.copyright}. {labels.registration}</small>
            <a href="#home">{footer.backToTop} <span aria-hidden="true">↑</span></a>
          </div>
        </div>
      </footer>
    </>
  );
}
