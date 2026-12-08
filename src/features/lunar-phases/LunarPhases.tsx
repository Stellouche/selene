'use client';

import Image from 'next/image';
import { useState } from 'react';
import { phases, phaseSource } from '@/content/lunar';
import { translations, type Language } from '@/content/translations';
import styles from './LunarPhases.module.css';

export function LunarPhases({ language }: { language: Language }) {
  const t = translations[language];
  const [selected, setSelected] = useState(4);
  const phase = phases[selected];
  const { name, description } = t.phases[phase.id];
  const light = new Intl.NumberFormat(language, { style: 'percent' }).format(phase.light / 100);

  return (
    <section id="phases" className={styles.section} aria-labelledby="phases-titre">
      <div className="wrap">
        <div className={styles.header}>
          <div>
            <p className="eyebrow"><span className="dot" /> {t.explorerLabel}</p>
            <h2 id="phases-titre">{t.explorerHeading[0]} <em>{t.explorerHeading[1]}</em></h2>
          </div>
          <a className="eyebrow" href={phaseSource}>{t.hemisphere} <span aria-hidden="true">↗</span></a>
        </div>
        <div className={styles.instrument}>
          <div className={styles.copy} aria-live="polite" aria-atomic="true">
            <div key={phase.id} className={styles.reveal}>
              <p className="eyebrow">{t.phaseLabel} {String(selected + 1).padStart(2, '0')} / 08</p>
              <h3>{name}</h3>
              <p className={styles.description}>{description}</p>
              <p className={styles.light}>{phase.light === 1 ? '<' : '≈'} {light} <span className="eyebrow">{t.illuminated}</span></p>
            </div>
          </div>
          <div className={styles.viewer}>
            <div className={styles.stage}>
              <div className={styles.orbit} aria-hidden="true" />
              <div className={styles.disc}>
                {phases.map((item, index) => (
                  <Image key={item.id} src={`/images/${item.id}.webp`} alt={index === selected ? `${t.disc} — ${t.phases[item.id].name}` : ''} aria-hidden={index !== selected} className={index === selected ? styles.visible : styles.hidden} fill unoptimized loading="eager" />
                ))}
              </div>
            </div>
            <div className={styles.controls} role="group" aria-label={t.phasePicker}>
              {phases.map((item, index) => (
                <button key={item.id} type="button" aria-label={t.phases[item.id].name} aria-pressed={index === selected} onClick={() => setSelected(index)}>
                  <span className={styles.phaseIcon} data-phase={index} aria-hidden="true" />
                  <span className="eyebrow" aria-hidden="true">{String(index + 1).padStart(2, '0')}</span>
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
