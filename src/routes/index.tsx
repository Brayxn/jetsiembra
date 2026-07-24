import { createFileRoute } from "@tanstack/react-router";
import heroProduct from "@/assets/hero-product.jpg";
import dryEarth from "@/assets/dry-earth.jpg";
import sprout from "@/assets/sprout.jpg";
import stagePlant from "@/assets/stage-plant.jpg";
import stageWater from "@/assets/stage-water.jpg";
import stageDissolve from "@/assets/stage-dissolve.jpg";
import stageSprout from "@/assets/stage-sprout.jpg";
import legacy from "@/assets/legacy.jpg";
import seedPaper from "@/assets/seed-paper.jpg";

export const Route = createFileRoute("/")({
  component: Landing,
});

function Nav() {
  return (
    <header className="absolute inset-x-0 top-0 z-40">
      <div className="mx-auto flex max-w-[1400px] items-center justify-between px-6 py-6 md:px-10 md:py-8">
        <a href="#top" className="flex items-baseline gap-2 text-bone">
          <span className="font-serif text-2xl font-bold italic tracking-tight text-jet-red">Jet</span>
          <span className="eyebrow text-bone/70">Siembra</span>
        </a>
        <nav className="hidden items-center gap-10 text-sm text-bone/80 md:flex">
          <a href="#problema" className="transition hover:text-bone">Cartagena</a>
          <a href="#proceso" className="transition hover:text-bone">Proceso</a>
          <a href="#empaque" className="transition hover:text-bone">Empaque</a>
          <a href="#legado" className="transition hover:text-bone">Legado</a>
        </nav>
        <a
          href="#comprar"
          className="inline-flex items-center gap-2 border border-bone/30 px-4 py-2 text-xs uppercase tracking-[0.2em] text-bone transition hover:bg-bone hover:text-cacao-deep"
        >
          Dónde comprar
        </a>
      </div>
    </header>
  );
}

function Hero() {
  return (
    <section id="top" className="relative overflow-hidden bg-cacao-deep text-bone">
      <Nav />
      <div className="mx-auto grid max-w-[1400px] grid-cols-1 gap-8 px-6 pb-24 pt-36 md:grid-cols-12 md:gap-6 md:px-10 md:pb-32 md:pt-44">
        <div className="md:col-span-7 md:pr-6">
          <p className="eyebrow mb-8 text-bone/60 animate-fade-up">Edición Siembra · 2026</p>
          <h1 className="font-display text-[clamp(2.6rem,7.5vw,6.5rem)] text-bone animate-fade-up">
            Cómelo.<br />
            Entiérralo.<br />
            <span className="italic text-terracotta">Cartagena</span><br />lo necesita.
          </h1>
          <div className="mt-12 grid grid-cols-1 gap-8 md:max-w-lg md:grid-cols-[auto_1fr] md:items-start md:gap-10">
            <div className="h-px w-16 bg-terracotta md:mt-3" />
            <p className="text-base leading-relaxed text-bone/75">
              Una edición especial de Jet con empaque de papel germinable. El chocolate que
              conoces desde 1962, ahora envuelto en semillas de árbol nativo. Cuando terminas,
              lo siembras.
            </p>
          </div>
          <div className="mt-12 flex flex-wrap items-center gap-6">
            <a
              href="#comprar"
              className="inline-flex items-center gap-3 bg-jet-yellow px-7 py-4 text-sm font-medium uppercase tracking-[0.18em] text-cacao-deep transition hover:bg-bone"
            >
              Preregistro
              <span aria-hidden>→</span>
            </a>
            <a href="#proceso" className="text-sm uppercase tracking-[0.18em] text-bone/60 underline-offset-4 hover:text-bone hover:underline">
              Cómo funciona
            </a>
          </div>
        </div>
        <div className="relative md:col-span-5">
          <div className="absolute -left-6 -top-8 hidden text-[10rem] font-serif italic text-bone/[0.04] md:block">01</div>
          <div className="relative">
            <img
              src={heroProduct}
              alt="Chocolatina Jet Siembra con envoltorio de papel germinable"
              width={1200}
              height={1408}
              className="w-full object-cover shadow-[0_40px_80px_-20px_rgba(0,0,0,0.6)]"
            />
            <div className="mt-6 flex justify-between text-[10px] uppercase tracking-[0.25em] text-bone/50">
              <span>Fig. 01</span>
              <span>Jet Siembra · 80g</span>
            </div>
          </div>
        </div>
      </div>
      <div className="border-t border-bone/10">
        <div className="mx-auto flex max-w-[1400px] flex-wrap items-center justify-between gap-4 px-6 py-5 text-[11px] uppercase tracking-[0.25em] text-bone/50 md:px-10">
          <span>Papel germinable · Semilla de árbol nativo</span>
          <span>Cacao 70% · Origen Colombia</span>
          <span>Cartagena de Indias</span>
        </div>
      </div>
    </section>
  );
}

function Problem() {
  return (
    <section id="problema" className="bg-bone text-cacao-deep">
      <div className="mx-auto grid max-w-[1400px] grid-cols-1 gap-12 px-6 py-28 md:grid-cols-12 md:gap-10 md:px-10 md:py-40">
        <div className="md:col-span-5">
          <img
            src={dryEarth}
            alt="Suelo agrietado en Cartagena"
            loading="lazy"
            width={1200}
            height={900}
            className="w-full object-cover"
          />
        </div>
        <div className="md:col-span-6 md:col-start-7 md:pt-8">
          <p className="eyebrow mb-8 text-terracotta">02 — El contexto</p>
          <h2 className="font-display text-[clamp(2rem,4.5vw,3.6rem)]">
            Cartagena pierde cobertura arbórea todos los años.
          </h2>
          <div className="mt-10 grid grid-cols-2 gap-8 border-y border-cacao-deep/10 py-8">
            <div>
              <p className="font-serif text-5xl font-semibold text-terracotta">37°C</p>
              <p className="mt-2 text-xs uppercase tracking-[0.18em] text-muted-foreground">
                Temperatura promedio en aumento
              </p>
            </div>
            <div>
              <p className="font-serif text-5xl font-semibold text-terracotta">−18%</p>
              <p className="mt-2 text-xs uppercase tracking-[0.18em] text-muted-foreground">
                Cobertura vegetal urbana desde 2000
              </p>
            </div>
          </div>
          <p className="mt-10 max-w-lg text-base leading-relaxed text-muted-foreground">
            No es una campaña de conciencia. Es un problema físico. La ciudad más
            calurosa de Colombia necesita sombra, oxígeno y raíces que sostengan
            el suelo. Jet Siembra convierte cada envoltorio en la posibilidad de un árbol.
          </p>
        </div>
      </div>
    </section>
  );
}

const stages = [
  { n: "I", title: "Sembrar", copy: "Entierra el envoltorio a dos centímetros de profundidad, en tierra suelta.", img: stagePlant },
  { n: "II", title: "Regar", copy: "Humedece a diario. La fibra vegetal comienza a ceder al agua.", img: stageWater },
  { n: "III", title: "Deshacer", copy: "El papel se descompone y libera las semillas al contacto con la tierra.", img: stageDissolve },
  { n: "IV", title: "Brotar", copy: "En diez a quince días germina un árbol nativo de la región Caribe.", img: stageSprout },
];

function Process() {
  return (
    <section id="proceso" className="bg-cacao text-bone">
      <div className="mx-auto max-w-[1400px] px-6 py-28 md:px-10 md:py-40">
        <div className="grid grid-cols-1 items-end gap-8 md:grid-cols-12">
          <div className="md:col-span-7">
            <p className="eyebrow mb-8 text-bone/50">03 — El proceso</p>
            <h2 className="font-display text-[clamp(2rem,4.8vw,4rem)] text-bone">
              Cuatro gestos entre <span className="italic text-terracotta">comer</span> y <span className="italic">sembrar</span>.
            </h2>
          </div>
          <p className="text-sm leading-relaxed text-bone/60 md:col-span-4 md:col-start-9">
            Sin herramientas, sin instrucciones complicadas. Un ritual de dos semanas
            que empieza en tu mano y termina en la tierra.
          </p>
        </div>

        <div className="mt-20 grid grid-cols-1 gap-x-6 gap-y-16 md:grid-cols-4">
          {stages.map((s, i) => (
            <article key={s.n} className={`group ${i % 2 === 1 ? "md:mt-16" : ""}`}>
              <div className="overflow-hidden">
                <img
                  src={s.img}
                  alt={s.title}
                  loading="lazy"
                  width={800}
                  height={1000}
                  className="aspect-[4/5] w-full object-cover transition duration-[1200ms] ease-out group-hover:scale-[1.03]"
                />
              </div>
              <div className="mt-6 flex items-baseline justify-between border-b border-bone/15 pb-3">
                <span className="font-serif text-sm italic text-terracotta">{s.n}</span>
                <span className="eyebrow text-bone/40">Etapa</span>
              </div>
              <h3 className="mt-4 font-serif text-2xl font-medium text-bone">{s.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-bone/60">{s.copy}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function Package() {
  return (
    <section id="empaque" className="bg-bone text-cacao-deep">
      <div className="mx-auto grid max-w-[1400px] grid-cols-1 gap-16 px-6 py-28 md:grid-cols-12 md:gap-10 md:px-10 md:py-40">
        <div className="md:col-span-5 md:pt-12">
          <p className="eyebrow mb-8 text-terracotta">04 — El empaque</p>
          <h2 className="font-display text-[clamp(2rem,4.5vw,3.6rem)]">
            Dos capas. Una idea muy simple.
          </h2>
          <p className="mt-8 max-w-md text-base leading-relaxed text-muted-foreground">
            Por dentro, una lámina delgada de plástico protege el chocolate del
            aire y de la humedad. Por fuera, un papel hecho a mano con fibra vegetal
            reciclada y semillas de árbol nativo.
          </p>

          <dl className="mt-12 divide-y divide-cacao-deep/10 border-y border-cacao-deep/10">
            <div className="grid grid-cols-[auto_1fr] items-baseline gap-6 py-5">
              <dt className="font-serif text-sm italic text-terracotta">A</dt>
              <div>
                <p className="font-serif text-lg">Papel germinable</p>
                <p className="mt-1 text-sm text-muted-foreground">
                  Fibra vegetal reciclada · semilla de matarratón, ceiba y roble
                </p>
              </div>
            </div>
            <div className="grid grid-cols-[auto_1fr] items-baseline gap-6 py-5">
              <dt className="font-serif text-sm italic text-terracotta">B</dt>
              <div>
                <p className="font-serif text-lg">Lámina protectora</p>
                <p className="mt-1 text-sm text-muted-foreground">
                  Barrera técnica que preserva sabor, aroma y frescura hasta 9 meses
                </p>
              </div>
            </div>
            <div className="grid grid-cols-[auto_1fr] items-baseline gap-6 py-5">
              <dt className="font-serif text-sm italic text-terracotta">C</dt>
              <div>
                <p className="font-serif text-lg">Sello Jet</p>
                <p className="mt-1 text-sm text-muted-foreground">
                  Impresión con tintas vegetales sobre superficie sin blanqueadores
                </p>
              </div>
            </div>
          </dl>
        </div>

        <div className="relative md:col-span-7">
          <img
            src={seedPaper}
            alt="Detalle del papel germinable con semillas embebidas"
            loading="lazy"
            width={1200}
            height={800}
            className="w-full object-cover"
          />
          {/* Cross-section annotated diagram */}
          <svg
            viewBox="0 0 800 320"
            className="mt-8 w-full text-cacao-deep"
            aria-label="Corte transversal del empaque"
          >
            <defs>
              <pattern id="paperFill" width="6" height="6" patternUnits="userSpaceOnUse">
                <path d="M0 6L6 0" stroke="currentColor" strokeWidth="0.4" opacity="0.35" />
              </pattern>
            </defs>

            {/* Paper layer */}
            <rect x="80" y="120" width="560" height="34" fill="url(#paperFill)" stroke="currentColor" strokeWidth="1" />
            {/* Plastic layer */}
            <rect x="80" y="154" width="560" height="14" fill="none" stroke="currentColor" strokeWidth="1" strokeDasharray="3 3" />
            {/* Chocolate */}
            <rect x="80" y="168" width="560" height="60" fill="currentColor" opacity="0.85" />
            {/* Seeds */}
            {[140, 210, 300, 380, 470, 560].map((x, i) => (
              <ellipse key={i} cx={x} cy={137} rx="6" ry="2.2" fill="currentColor" />
            ))}

            {/* Annotations */}
            <g fontFamily="Inter, sans-serif" fontSize="10" letterSpacing="1.5" fill="currentColor">
              <line x1="200" y1="70" x2="200" y2="118" stroke="currentColor" strokeWidth="0.6" />
              <text x="80" y="60" style={{ textTransform: "uppercase" }}>A · Papel germinable</text>

              <line x1="420" y1="200" x2="420" y2="252" stroke="currentColor" strokeWidth="0.6" />
              <text x="330" y="270" style={{ textTransform: "uppercase" }}>B · Lámina protectora</text>

              <line x1="600" y1="200" x2="720" y2="90" stroke="currentColor" strokeWidth="0.6" />
              <text x="640" y="80" style={{ textTransform: "uppercase" }}>C · Chocolate 70%</text>
            </g>
          </svg>
        </div>
      </div>
    </section>
  );
}

function Price() {
  return (
    <section className="relative overflow-hidden bg-cacao-deep text-bone">
      <div className="mx-auto grid max-w-[1400px] grid-cols-1 gap-12 px-6 py-28 md:grid-cols-12 md:gap-10 md:px-10 md:py-40">
        <div className="md:col-span-7">
          <p className="eyebrow mb-10 text-bone/50">05 — El precio</p>
          <h2 className="font-display text-[clamp(2.4rem,6vw,5.2rem)] leading-[0.95]">
            $1.700 pesos <br className="hidden md:block" />
            que se convierten <br className="hidden md:block" />
            en un <span className="italic text-jet-yellow">árbol</span>.
          </h2>
          <p className="mt-10 max-w-lg text-base leading-relaxed text-bone/70">
            El Jet tradicional cuesta $1.200. Jet Siembra cuesta $2.900. La diferencia
            no cubre marketing, no cubre lujo. Cubre el papel germinable, la semilla
            y el trabajo de artesanos locales que fabrican cada envoltorio a mano.
          </p>
        </div>

        <div className="md:col-span-5">
          <div className="grid grid-cols-2 divide-x divide-bone/15 border-y border-bone/15">
            <div className="p-8">
              <p className="eyebrow text-bone/40">Jet</p>
              <p className="mt-6 font-serif text-4xl">$1.200</p>
              <p className="mt-3 text-xs text-bone/50">Envoltorio plástico</p>
            </div>
            <div className="bg-bone/[0.03] p-8">
              <p className="eyebrow text-terracotta">Jet Siembra</p>
              <p className="mt-6 font-serif text-4xl">$2.900</p>
              <p className="mt-3 text-xs text-bone/60">Envoltorio germinable + semilla</p>
            </div>
          </div>
          <div className="mt-8 flex items-start gap-4 border border-bone/15 p-6">
            <img src={sprout} alt="" width={80} height={96} className="h-24 w-20 object-cover" loading="lazy" />
            <div>
              <p className="font-serif text-lg text-bone">Un árbol por chocolatina.</p>
              <p className="mt-2 text-sm text-bone/60">
                Si el 1% de quienes comen Jet siembran uno, Cartagena gana más de
                40.000 árboles nuevos al año.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Legacy() {
  return (
    <section id="legado" className="bg-terracotta text-bone">
      <div className="mx-auto max-w-[1400px] px-6 py-28 md:px-10 md:py-40">
        <div className="grid grid-cols-1 gap-12 md:grid-cols-12">
          <div className="md:col-span-5">
            <p className="eyebrow mb-8 text-bone/70">06 — Legado</p>
            <h2 className="font-display text-[clamp(2rem,4.6vw,3.8rem)]">
              Desde 1962 sembrando momentos. <br />
              Ahora, <span className="italic">sembrando vida</span>.
            </h2>
          </div>
          <div className="md:col-span-7">
            <img
              src={legacy}
              alt="Archivo Jet, Cartagena, década de 1960"
              loading="lazy"
              width={1400}
              height={900}
              className="w-full object-cover grayscale"
            />
            <p className="mt-6 text-[11px] uppercase tracking-[0.25em] text-bone/60">
              Archivo · Cartagena · c. 1962
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

function CTA() {
  return (
    <section id="comprar" className="bg-cacao-deep text-bone">
      <div className="mx-auto max-w-[1400px] px-6 py-24 md:px-10 md:py-32">
        <div className="grid grid-cols-1 items-end gap-12 md:grid-cols-12">
          <div className="md:col-span-7">
            <h3 className="font-display text-[clamp(2rem,4vw,3.2rem)]">
              Lanzamiento limitado. <br />
              <span className="italic text-jet-yellow">Cartagena, marzo 2026.</span>
            </h3>
            <p className="mt-6 max-w-lg text-base text-bone/70">
              Deja tu correo y te avisamos dónde encontrarla el día del lanzamiento.
            </p>
          </div>
          <form
            className="md:col-span-5"
            onSubmit={(e) => e.preventDefault()}
          >
            <div className="flex flex-col gap-3 sm:flex-row">
              <input
                type="email"
                required
                placeholder="tu@correo.co"
                className="flex-1 border border-bone/25 bg-transparent px-5 py-4 text-sm text-bone placeholder:text-bone/40 focus:border-jet-yellow focus:outline-none"
              />
              <button
                type="submit"
                className="bg-jet-yellow px-7 py-4 text-xs font-medium uppercase tracking-[0.2em] text-cacao-deep transition hover:bg-bone"
              >
                Preregistrarme
              </button>
            </div>
            <p className="mt-4 text-[11px] uppercase tracking-[0.2em] text-bone/40">
              Sin spam. Un solo correo el día del lanzamiento.
            </p>
          </form>
        </div>
      </div>
      <footer className="border-t border-bone/10">
        <div className="mx-auto flex max-w-[1400px] flex-wrap items-center justify-between gap-4 px-6 py-8 text-[11px] uppercase tracking-[0.25em] text-bone/40 md:px-10">
          <span>© Jet Siembra · Compañía Nacional de Chocolates</span>
          <span>Hecho en Cartagena de Indias</span>
        </div>
      </footer>
    </section>
  );
}

function Landing() {
  return (
    <main className="min-h-screen bg-bone">
      <Hero />
      <Problem />
      <Process />
      <Package />
      <Price />
      <Legacy />
      <CTA />
    </main>
  );
}
