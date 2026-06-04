import Image from "next/image";

import chocolateImage from "../chocolate.png";
import churroImage from "../churro.png";

import { HomeEffects } from "./home-effects";

const featuredItems = [
  {
    name: "Churros clasicos",
    detail: "Crujientes por fuera, tiernos por dentro y hechos al momento.",
    accent: "Recien hechos",
  },
  {
    name: "Porras de la casa",
    detail: "Masa aireada y un dorado profundo para desayunos con caracter.",
    accent: "Textura generosa",
  },
  {
    name: "Chocolate espeso",
    detail: "Cacao intenso, cremoso y pensado para mojar sin prisa.",
    accent: "Firma MOJA",
  },
  {
    name: "Boxes para compartir",
    detail: "Una base pensada para futuras ventas online y pedidos especiales.",
    accent: "Proximamente",
  },
];

const pillars = [
  "Producto sencillo bien hecho",
  "Imagen calida y reconocible",
  "Estructura lista para catering",
  "Base preparada para Stripe despues",
];

export default function Home() {
  return (
    <main className="page-shell">
      <HomeEffects />

      <section className="hero-section" data-hero>
        <div className="hero-ambient hero-ambient-back" aria-hidden="true" />
        <div className="hero-ambient hero-ambient-front" aria-hidden="true" />
        <div className="hero-scroll-churro" aria-hidden="true">
          <Image src={churroImage} alt="" priority />
        </div>

        <header className="topbar">
          <div className="brand-stack">
            <a className="brand-lockup" href="#inicio" aria-label="Ir al inicio de MOJA">
              <Image
                src="/brand/moja-logo-beige.svg"
                alt="MOJA"
                width={168}
                height={62}
                priority
              />
            </a>

            <div className="hero-chocolate" aria-hidden="true">
              <Image src={chocolateImage} alt="" priority style={{ width: "100%", height: "auto" }} />
            </div>
          </div>

          <nav className="topnav" aria-label="Navegacion principal">
            <a href="#catalogo">Catalogo</a>
            <a href="#marca">Marca</a>
          </nav>

          <a className="cta-link" href="#catalogo">
            Ver carta
          </a>
        </header>

        <div className="hero-grid" id="inicio">
          <div className="hero-copy" data-reveal data-reveal-delay="0">
            <h1>
              Churros con presencia,
              <br />
              chocolate para mojar,
              <br />
              y una marca con hambre de crecer.
            </h1>
            <p>
              Esta primera version presenta el universo de MOJA con una home visual,
              editorial y lista para evolucionar hacia catering, pedidos especiales y
              compra online.
            </p>

            <div className="hero-actions">
              <a className="button button-primary" href="#catalogo">
                Explorar catalogo
              </a>
            </div>
          </div>

          <div className="hero-art" aria-hidden="true" data-reveal data-reveal-delay="1">
            <div className="hero-centerpiece">
              <div className="hero-centerpiece-ring hero-centerpiece-ring-one" />
              <div className="hero-centerpiece-ring hero-centerpiece-ring-two" />
              <div className="hero-emblem">
                <Image src="/brand/moja-logo-black.svg" alt="" width={196} height={72} />
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="story-section" id="marca" data-reveal>
        <div>
          <span className="section-kicker">La marca</span>
          <h2>Un lenguaje visual calido, limpio y con caracter propio.</h2>
        </div>
        <p>
          La identidad existente de MOJA ya marca el tono: beige tostado, negro intenso
          y un logotipo con mucha personalidad. La web se apoya en ese contraste para
          verse gastronomica, directa y preparada para convertirse en algo mas que una
          simple landing.
        </p>
      </section>

      <section className="catalog-section" id="catalogo">
        <div className="catalog-glow" aria-hidden="true" />
        <div className="section-heading" data-reveal>
          <span className="section-kicker">Catalogo inicial</span>
          <h2>Una carta placeholder pensada para reemplazarse por producto real.</h2>
          <p>
            La estructura ya distingue destacados, categorias futuras y mensajes de
            venta para que luego solo haya que conectar contenido real.
          </p>
        </div>

        <div className="catalog-grid">
          {featuredItems.map((item) => (
            <article className="catalog-card" key={item.name} data-reveal>
              <div className="catalog-card-swirl" aria-hidden="true" />
              <span className="catalog-accent">{item.accent}</span>
              <h3>{item.name}</h3>
              <p>{item.detail}</p>
              <a href="#marca">Preparado para crecer</a>
            </article>
          ))}
        </div>
      </section>

      <section className="experience-section">
        <div className="experience-panel experience-panel-dark" data-reveal>
          <div className="panel-ribbon" aria-hidden="true" />
          <span className="section-kicker">Ritmo de marca</span>
          <h2>Menos plantilla, mas atmosfera.</h2>
          <p>
            El tono mezcla cercania y contundencia: bloques amplios, tipografia con
            presencia, mucho aire y CTA claros para orientar la navegacion.
          </p>
        </div>

        <div className="experience-panel experience-panel-light" data-reveal data-reveal-delay="1">
          <div className="panel-ribbon panel-ribbon-light" aria-hidden="true" />
          <span className="section-kicker">Base funcional</span>
          <ul className="pillars-list">
            {pillars.map((pillar) => (
              <li key={pillar}>{pillar}</li>
            ))}
          </ul>
        </div>
      </section>

      <footer className="footer" data-reveal>
        <Image src="/brand/moja-logo-beige.svg" alt="MOJA" width={130} height={48} />
        <div>
          <p>Churreria con identidad, catalogo y una base lista para escalar.</p>
          <a href="mailto:hola@moja.es">hola@moja.es</a>
        </div>
      </footer>
    </main>
  );
}
