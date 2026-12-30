"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { locations, sucursales } from "../lib/locations";
import { ClassVideo } from "./ClassVideo";
import { FireLogo } from "./FireLogo";
import { Reveal } from "./Reveal";
import styles from "./page.module.css";

const loc = locations["salsa-y-bachata-fuego"];
const telLink = `tel:+52${loc.phone.replace(/\s/g, "")}`;
const IMG = "/images/salsa-bachata";

const rhythms = [
  { id: "salsa", name: "Salsa", desc: "Empiezas con el paso básico. Si ya bailas, hay On1 y On2." },
  { id: "bachata", name: "Bachata", desc: "Sensual y tradicional. Aprendes a escuchar la música y a conectar con tu pareja." },
  { id: "cumbia", name: "Cumbia", desc: "La que nunca falta en una fiesta. Para bailar en pareja o en grupo." },
];

const heroClip = [
  {
    src: "/videos/salsa-bachata-hero.mp4",
    smallSrc: "/videos/salsa-bachata-hero-sm.mp4",
    poster: `${IMG}/poster.webp`,
    label: "Clase abierta de Salsa y Bachata Fuego",
  },
];

const gallery = [
  { src: "/videos/salsa-bachata-pareja.mp4", poster: `${IMG}/clip-pareja.webp`, label: "Los maestros marcan el paso frente al grupo" },
  { src: "/videos/salsa-bachata-grupo.mp4", poster: `${IMG}/clip-grupo.webp`, label: "El grupo completo baila bajo los árboles" },
  { src: "/videos/salsa-bachata-maestra.mp4", poster: `${IMG}/clip-maestra.webp`, label: "Una maestra enseña el paso" },
];

// The page shows this message before sending it, so both read from here.
const MESSAGE = {
  start: "Hola, quiero agendar mi clase muestra gratis de ",
  middle: " en Salsa y Bachata Fuego, sucursal ",
  end: ". ¿Qué días y horarios hay?",
};

const bookingLink = (rhythm: string, branch: string) =>
  `https://wa.me/${loc.waNumber}?text=${encodeURIComponent(
    MESSAGE.start + rhythm + MESSAGE.middle + branch + MESSAGE.end,
  )}`;

export default function SalsaYBachataFuegoPage() {
  const [rhythm, setRhythm] = useState(rhythms[0].id);
  const [branch, setBranch] = useState(sucursales[0].name);
  const [pastHero, setPastHero] = useState(false);
  const hero = useRef<HTMLElement>(null);

  useEffect(() => {
    if (!hero.current) return;
    const observer = new IntersectionObserver(([entry]) => setPastHero(!entry.isIntersecting), {
      rootMargin: "-120px 0px 0px",
    });
    observer.observe(hero.current);
    return () => observer.disconnect();
  }, []);

  return (
    <div className={styles.page}>
      <header className={`${styles.bar} ${pastHero ? styles.barVisible : ""}`}>
        <a className={styles.brand} href="#inicio" aria-label="Ir al inicio">
          <Image src={`${IMG}/logo.webp`} alt="Salsa y Bachata Fuego" width={1560} height={772} sizes="160px" />
        </a>
        <nav aria-label="Principal">
          <a href="#clases">Clases</a>
          <a href="#sucursales">Sucursales</a>
          <a className={styles.button} href="#contacto">Agendar clase gratis</a>
        </nav>
      </header>

      <main>
        <section className={styles.hero} id="inicio" ref={hero}>
          <div className={styles.intro}>
            <FireLogo sizes="(max-width: 900px) 86vw, 46vw" priority />
            <div className={styles.copy}>
              <h1>Aprende a bailar salsa, bachata y cumbia</h1>
              <p>Aunque nunca hayas bailado. Tu primera clase es gratis, en San Agustín y San Jerónimo.</p>
              <div className={styles.actions}>
                <a className={styles.button} href="#contacto">Agendar mi clase gratis</a>
                <a className={`${styles.link} ${styles.call}`} href={telLink} aria-label={`Llamar al ${loc.phone}`}>
                  <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                    <path d="M6.6 10.8a15.1 15.1 0 0 0 6.6 6.6l2.2-2.2a1 1 0 0 1 1-.25 11.4 11.4 0 0 0 3.6.57 1 1 0 0 1 1 1V20a1 1 0 0 1-1 1A17 17 0 0 1 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1c0 1.25.2 2.45.57 3.57a1 1 0 0 1-.25 1z" />
                  </svg>
                  <span>{loc.phone}</span>
                </a>
              </div>
            </div>
          </div>
          <ClassVideo className={styles.film} clips={heroClip} />
        </section>

        <section className={styles.styles} id="clases">
          <Reveal className={styles.list}>
            <h2>Empieza desde cero o sube de nivel</h2>
            {rhythms.map((r, i) => (
              <a
                className={styles.row}
                href="#contacto"
                key={r.id}
                style={{ "--i": i } as React.CSSProperties}
                onClick={() => setRhythm(r.id)}
              >
                <h3>{r.name}</h3>
                <p>{r.desc}</p>
                <span className={styles.arrow}>
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                    <path d="M5 12h14M13 6l6 6-6 6" />
                  </svg>
                </span>
              </a>
            ))}
          </Reveal>
          <Reveal className={styles.photo}>
            <Image
              src={`${IMG}/pareja.webp`}
              loading="eager"
              fetchPriority="low"
              alt="Dos maestros guían una clase al aire libre"
              fill
              sizes="(max-width: 900px) 1px, 40vw"
            />
          </Reveal>
        </section>

        <section aria-label="Videos de clase">
          <Reveal>
            <ClassVideo className={styles.gallery} clips={gallery} />
          </Reveal>
          <p className={styles.caption}>Clase abierta en San Pedro de Pinta, marzo de 2026</p>
        </section>

        <section className={styles.booking}>
          <Reveal className={styles.photo}>
            <Image
              src={`${IMG}/maestro.webp`}
              loading="eager"
              fetchPriority="low"
              alt="Maestro de Salsa y Bachata Fuego en clase"
              fill
              sizes="(max-width: 900px) 100vw, 42vw"
            />
          </Reveal>
          <div className={styles.form} id="contacto">
            <h2>Tu primera clase es gratis</h2>
            <p>Sin compromiso. Escoge ritmo y sucursal, y sigue por WhatsApp.</p>
            <fieldset>
              <legend>Qué quieres bailar</legend>
              <div className={`${styles.options} ${styles.rhythms}`}>
                {rhythms.map((r) => (
                  <label key={r.id}>
                    <input
                      type="radio"
                      name="rhythm"
                      value={r.id}
                      checked={rhythm === r.id}
                      onChange={() => setRhythm(r.id)}
                    />
                    <span>{r.name}</span>
                  </label>
                ))}
              </div>
            </fieldset>
            <fieldset>
              <legend>En qué sucursal</legend>
              <div className={`${styles.options} ${styles.branches}`}>
                {sucursales.map((s) => (
                  <label key={s.id}>
                    <input
                      type="radio"
                      name="branch"
                      value={s.name}
                      checked={branch === s.name}
                      onChange={() => setBranch(s.name)}
                    />
                    <span>
                      <b>{s.name}</b>
                      <small>{s.addressLine}</small>
                    </span>
                  </label>
                ))}
              </div>
            </fieldset>
            <div className={styles.message}>
              <p>Tu mensaje</p>
              <p className={styles.bubble}>
                {MESSAGE.start}
                <mark key={rhythm}>{rhythm}</mark>
                {MESSAGE.middle}
                <mark key={branch}>{branch}</mark>
                {MESSAGE.end}
              </p>
            </div>
            <div className={styles.actions}>
              <a className={styles.button} href={bookingLink(rhythm, branch)} target="_blank" rel="noopener noreferrer">
                <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z" />
                </svg>
                Agendar por WhatsApp
              </a>
            </div>
          </div>
        </section>
      </main>

      <footer id="sucursales">
        <Reveal>
          <FireLogo sizes="(max-width: 900px) 82vw, 470px" />
        </Reveal>
        {sucursales.map((s) => (
          <div key={s.id}>
            <h3>{s.name}</h3>
            <p>{s.addressLine}</p>
            <div className={styles.links}>
              <a className={styles.link} href={s.mapsUrl} target="_blank" rel="noopener noreferrer">Cómo llegar</a>
              <a className={styles.link} href={s.instagramUrl} target="_blank" rel="noopener noreferrer">Instagram</a>
              {s.facebookUrl && (
                <a className={styles.link} href={s.facebookUrl} target="_blank" rel="noopener noreferrer">Facebook</a>
              )}
            </div>
          </div>
        ))}
        <div className={styles.baseline}>
          <a className={styles.link} href={telLink}>{loc.phone}</a>
          <a className={styles.link} href={bookingLink(rhythm, branch)} target="_blank" rel="noopener noreferrer">WhatsApp</a>
          <a className={styles.link} href="https://www.fuegolatino.dance">Fuego Latino Dance Studio</a>
        </div>
      </footer>
    </div>
  );
}
