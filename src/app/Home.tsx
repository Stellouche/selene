import Image from 'next/image';
import { archives, phaseCredit, phaseSource } from '@/content/lunar';
import { languages, translations, type Language } from '@/content/translations';
import { LunarPhases } from '@/features/lunar-phases/LunarPhases';

export function Home({ language }: { language: Language }) {
  const t = translations[language];
  return (
    <main>
      <section id="accueil" className="hero" aria-labelledby="titre">
        <div className="heroImage">
          <Image src="/images/pleine-lune.webp" alt="" fill preload unoptimized />
        </div>
        <div className="wrap heroInner">
          <nav aria-label={t.navigation}>
            <a className="wordmark" href="#accueil"><span aria-hidden="true" />Sélène</a>
            <div className="navLinks">
              <a href="#phases">{t.phasesLink}</a>
              <a href="#galerie">{t.archivesLink}</a>
              <div className="languageLinks" role="group" aria-label={t.languages}>
                {languages.map(({ code, label, href }) => (
                  <a key={code} href={href} hrefLang={code} lang={code} aria-label={label} aria-current={code === language ? 'page' : undefined}>{code.toUpperCase()}</a>
                ))}
              </div>
            </div>
          </nav>
          <div className="heroCopy">
            <p className="eyebrow"><span className="dot" /> {t.heroLabel}</p>
            <h1 id="titre">{t.heroHeading[0]}<br /><em>{t.heroHeading[1]}</em></h1>
            <a className="heroLink" href="#phases">{t.exploreLink} <span aria-hidden="true">↘</span></a>
          </div>
          <a className="heroCredit eyebrow" href={phaseSource} aria-label={phaseCredit}>{t.heroCredit}</a>
        </div>
      </section>
      <LunarPhases language={language} />
      <section id="galerie" className="gallery" aria-labelledby="galerie-titre">
        <div className="wrap">
          <p className="eyebrow"><span className="dot" /> {t.galleryLabel}</p>
          <h2 id="galerie-titre">{t.galleryHeading[0]} <em>{t.galleryHeading[1]}</em></h2>
          <div className="archiveGrid">
            {archives.map((archive) => (
              <figure key={archive.id}>
                <div className="archiveImage">
                  <Image src={`/images/${archive.id}.webp`} alt={t.archives[archive.id].alt} fill unoptimized />
                </div>
                <figcaption>
                  <p className="eyebrow">{archive.mission}</p>
                  <h3>{t.archives[archive.id].title}</h3>
                  <a className="credit" href={archive.source}>{archive.credit} <span aria-hidden="true">↗</span></a>
                </figcaption>
              </figure>
            ))}
          </div>
          <footer><a className="wordmark" href="#accueil"><span aria-hidden="true" />Sélène</a><a className="credit byline" href="https://stella-petrescu-portfolio.vercel.app/">{t.byline}</a><a className="eyebrow" href="#accueil">{t.backToTop} <span aria-hidden="true">↑</span></a></footer>
        </div>
      </section>
    </main>
  );
}
