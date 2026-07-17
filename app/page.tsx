import { ArrowRight, ArrowUpRight } from "lucide-react";
type Action = {
    label: string;
    href: string;
};
type CatalogItem = {
    title: string;
    body: string;
    detail: string;
};
type RitualItem = {
    title: string;
    body: string;
    detail: string;
};
const actions: Action[] = [
    { label: "Voir la gamme", href: "#gamme" },
    { label: "Lire les recettes", href: "#recettes" },
];
const catalogItems: CatalogItem[] = [
    {
        title: "Énergie",
        body: "Pour les journées qui demandent un supplément d'âme et de vitalité, du matin jusqu'au soir.",
        detail: "Catégorie par défaut — produits à découvrir",
    },
    {
        title: "Récupération",
        body: "Pour le corps qui se relève, après l'effort ou simplement après une journée chargée.",
        detail: "Catégorie par défaut — produits à découvrir",
    },
    {
        title: "Bien-être",
        body: "Pour l'équilibre au quotidien — le fond, la base, ce qui soutient tout le reste.",
        detail: "Catégorie par défaut — produits à découvrir",
    },
];
const ritualItems: RitualItem[] = [
    {
        title: "Le geste qui complète",
        body: "Un complément choisi avec intention, pour soutenir ce que le corps demande — sans excès, sans complexité, juste l'utile au bon moment.",
        detail: "",
    },
    {
        title: "Le geste qui nourrit",
        body: "Une recette healthy que l'on a envie de refaire, avec des ingrédients que l'on comprend et un résultat qui fait du bien au corps et à l'esprit.",
        detail: "",
    },
];
function SolarMotif({ className = "", strokeWidth = 1, }: {
    className?: string;
    strokeWidth?: number;
}) {
    const petals = Array.from({ length: 14 }, (_, i) => {
        const angle = (i * (360 / 14)) * (Math.PI / 180);
        const r1 = 30;
        const r2 = 86;
        const x1 = 100 + Math.cos(angle) * r1;
        const y1 = 100 + Math.sin(angle) * r1;
        const x2 = 100 + Math.cos(angle) * r2;
        const y2 = 100 + Math.sin(angle) * r2;
        const cx = 100 + Math.cos(angle + 0.18) * 58;
        const cy = 100 + Math.sin(angle + 0.18) * 58;
        return `M ${x1.toFixed(2)} ${y1.toFixed(2)} Q ${cx.toFixed(2)} ${cy.toFixed(2)} ${x2.toFixed(2)} ${y2.toFixed(2)}`;
    });
    const innerPetals = Array.from({ length: 14 }, (_, i) => {
        const angle = (i * (360 / 14) + 360 / 28) * (Math.PI / 180);
        const r1 = 22;
        const r2 = 48;
        const x1 = 100 + Math.cos(angle) * r1;
        const y1 = 100 + Math.sin(angle) * r1;
        const x2 = 100 + Math.cos(angle) * r2;
        const y2 = 100 + Math.sin(angle) * r2;
        const cx = 100 + Math.cos(angle + 0.22) * 36;
        const cy = 100 + Math.sin(angle + 0.22) * 36;
        return `M ${x1.toFixed(2)} ${y1.toFixed(2)} Q ${cx.toFixed(2)} ${cy.toFixed(2)} ${x2.toFixed(2)} ${y2.toFixed(2)}`;
    });
    return (<svg viewBox="0 0 200 200" className={className} fill="none" stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="round" aria-hidden="true">
      <path d={petals.join(" ")}/>
      <path d={innerPetals.join(" ")}/>
      <circle cx="100" cy="100" r="15"/>
      <circle cx="100" cy="100" r="20" strokeDasharray="1.5 4"/>
    </svg>);
}
function CategoryGlyph({ kind }: {
    kind: "energie" | "recuperation" | "bienetre";
}) {
    const common = {
        viewBox: "0 0 48 48",
        fill: "none" as const,
        stroke: "currentColor",
        strokeWidth: 1.25,
        strokeLinecap: "round" as const,
        strokeLinejoin: "round" as const,
        className: "h-10 w-10",
        "aria-hidden": "true" as const,
    };
    if (kind === "energie") {
        return (<svg {...common}>
        <circle cx="24" cy="24" r="9"/>
        <circle cx="24" cy="24" r="4"/>
        {Array.from({ length: 8 }, (_, i) => {
                const a = (i * 45) * (Math.PI / 180);
                const x1 = 24 + Math.cos(a) * 13;
                const y1 = 24 + Math.sin(a) * 13;
                const x2 = 24 + Math.cos(a) * 19;
                const y2 = 24 + Math.sin(a) * 19;
                return <line key={i} x1={x1} y1={y1} x2={x2} y2={y2}/>;
            })}
      </svg>);
    }
    if (kind === "recuperation") {
        return (<svg {...common}>
        <path d="M6 30 C 14 18, 20 18, 24 26 S 34 34, 42 22"/>
        <path d="M6 20 C 14 8, 20 8, 24 16 S 34 24, 42 12" opacity="0.5"/>
      </svg>);
    }
    // bien-être : spirale douce
    const spiralPoints = Array.from({ length: 60 }, (_, i) => {
        const t = i / 59;
        const a = t * Math.PI * 4.5;
        const r = 2 + t * 16;
        return [24 + Math.cos(a) * r, 24 + Math.sin(a) * r];
    });
    const d = spiralPoints
        .map((p, i) => `${i === 0 ? "M" : "L"} ${p[0].toFixed(2)} ${p[1].toFixed(2)}`)
        .join(" ");
    return (<svg {...common}>
      <path d={d}/>
    </svg>);
}
export default function Page() {
    return (<main className="min-h-screen bg-ivory text-charcoal font-sans antialiased selection:bg-terracotta/20 selection:text-charcoal">
      {/* ──────────────────────────────  HERO  ────────────────────────────── */}
      <section className="relative overflow-hidden">
        <div className="mx-auto max-w-[1400px] px-6 sm:px-10 lg:px-16">
          {/* wordmark + nav */}
          <header className="flex items-center justify-between py-8 sm:py-10">
            <a href="/" className="font-serif text-2xl italic tracking-[0.18em] text-olive" aria-label="Heliante — accueil">
              Heliante
            </a>
            <nav className="hidden items-center gap-8 text-sm text-charcoal/70 sm:flex">
              <a href="#gamme" className="transition-colors hover:text-olive">
                La gamme
              </a>
              <a href="#recettes" className="transition-colors hover:text-olive">
                Recettes
              </a>
              <a href="#rituel" className="transition-colors hover:text-olive">
                Le rituel
              </a>
            </nav>
          </header>

          {/* hero body — asymmetric */}
          <div className="grid grid-cols-1 gap-12 pt-10 pb-24 sm:pt-16 lg:grid-cols-12 lg:gap-8 lg:pb-32">
            <div className="lg:col-span-7 lg:pt-10">
              <p className="flex items-center gap-3 text-xs font-medium uppercase tracking-[0.28em] text-terracotta">
                <span className="h-px w-8 bg-terracotta/60"/>
                Compléments &amp; cuisine healthy
              </p>
              <h1 className="mt-8 font-serif text-[clamp(2.75rem,7vw,5.75rem)] leading-[0.98] tracking-[-0.01em] text-charcoal">
                Le bien-être,
                <br />
                <span className="italic text-olive">au naturel</span> et pour tous
              </h1>
              <p className="mt-8 max-w-xl text-lg leading-relaxed text-charcoal/75">
                Heliante réunit une gamme de compléments alimentaires et un journal de recettes
                healthy, pensés pour le quotidien de chacun — sans expertise, sans promesse
                miracle, juste l&apos;envie de prendre soin de soi.
              </p>
              <div className="mt-10 flex flex-col gap-4 sm:flex-row sm:items-center">
                {actions.map((a, i) => (<a key={a.href} href={a.href} className={"group inline-flex items-center justify-between gap-3 rounded-full border px-7 py-4 text-sm font-medium transition-all duration-300 " +
                (i === 0
                    ? "border-olive bg-olive text-ivory hover:bg-charcoal hover:border-charcoal"
                    : "border-charcoal/15 bg-transparent text-charcoal hover:border-olive hover:text-olive")}>
                    <span>{a.label}</span>
                    <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1"/>
                  </a>))}
              </div>
            </div>

            {/* solar motif — right breathing space */}
            <div className="relative lg:col-span-5">
              <div className="relative mx-auto aspect-square w-full max-w-[440px]">
                <div className="absolute inset-0 rounded-full bg-gradient-to-br from-sand to-ivory"/>
                <SolarMotif className="absolute inset-0 h-full w-full text-olive" strokeWidth={0.8}/>
                <div className="absolute inset-0 flex items-center justify-center">
                  <span className="font-serif text-sm italic tracking-[0.3em] text-olive/70">
                    solaire
                  </span>
                </div>
              </div>
              <p className="mt-6 text-center font-serif text-sm italic text-charcoal/50 lg:hidden">
                Le tournesol, signature d&apos;Heliante.
              </p>
            </div>
          </div>

          {/* baseline filet */}
          <div className="flex items-center gap-6 border-t border-charcoal/10 pb-10 pt-2 text-xs uppercase tracking-[0.25em] text-charcoal/45">
            <span>Naturel</span>
            <span className="h-px flex-1 bg-charcoal/10"/>
            <span>Accessible</span>
            <span className="h-px flex-1 bg-charcoal/10"/>
            <span>Transparent</span>
          </div>
        </div>
      </section>

      {/* ──────────────────────────────  GAMME  ────────────────────────────── */}
      <section id="gamme" className="relative scroll-mt-8 bg-ivory">
        <div className="mx-auto max-w-[1400px] px-6 sm:px-10 lg:px-16">
          {/* section heading — offset, not centered */}
          <div className="grid grid-cols-1 gap-8 py-20 lg:grid-cols-12 lg:py-28">
            <div className="lg:col-span-4">
              <p className="flex items-center gap-3 text-xs font-medium uppercase tracking-[0.28em] text-terracotta">
                <span className="h-px w-8 bg-terracotta/60"/>
                La gamme
              </p>
            </div>
            <div className="lg:col-span-8">
              <h2 className="font-serif text-[clamp(2rem,4.5vw,3.5rem)] leading-[1.05] tracking-[-0.01em]">
                Des compléments pensés pour votre quotidien
              </h2>
              <p className="mt-6 max-w-2xl text-lg leading-relaxed text-charcoal/75">
                Pas de catalogue interminable ni de jargon. Heliante propose une gamme courte et
                lisible, organisée autour de ce que vous cherchez — un coup de boost, une
                récupération, un fond de bien-être — pour s&apos;y retrouver sans devoir devenir
                expert.
              </p>
            </div>
          </div>

          {/* thematic catalog — vertical, editorial */}
          <div className="border-t border-charcoal/12">
            {catalogItems.map((item, i) => {
            const kind = item.title === "Énergie"
                ? "energie"
                : item.title === "Récupération"
                    ? "recuperation"
                    : "bienetre";
            return (<article key={item.title} className="group relative -mx-6 cursor-default border-b border-charcoal/12 px-6 transition-colors duration-500 hover:bg-sand/60 sm:-mx-10 sm:px-10 lg:-mx-16 lg:px-16">
                  <div className="grid grid-cols-1 items-center gap-8 py-12 lg:grid-cols-12 lg:gap-10 lg:py-16">
                    {/* index + glyph */}
                    <div className="flex items-center gap-6 lg:col-span-3">
                      <span className="font-serif text-sm italic text-terracotta/80">
                        {String(i + 1).padStart(2, "0")}
                      </span>
                      <span className="text-olive transition-transform duration-500 group-hover:rotate-6">
                        <CategoryGlyph kind={kind}/>
                      </span>
                    </div>
                    {/* title + body */}
                    <div className="lg:col-span-7">
                      <h3 className="font-serif text-[clamp(1.75rem,3.5vw,2.75rem)] leading-tight text-charcoal transition-transform duration-500 group-hover:translate-x-2">
                        {item.title}
                      </h3>
                      <p className="mt-3 max-w-xl text-base leading-relaxed text-charcoal/70">
                        {item.body}
                      </p>
                    </div>
                    {/* detail */}
                    <div className="lg:col-span-2 lg:text-right">
                      <p className="text-xs uppercase tracking-[0.18em] text-charcoal/45">
                        {item.detail}
                      </p>
                    </div>
                  </div>
                </article>);
        })}
          </div>

          {/* contextual cross-link — in flow, not boxed */}
          <div className="py-16 lg:py-20">
            <a href="#recettes" className="group inline-flex max-w-full items-baseline gap-3 font-serif text-xl italic leading-snug text-olive transition-colors hover:text-terracotta sm:text-2xl">
              <span className="h-px w-10 flex-shrink-0 self-center bg-olive/50 transition-colors group-hover:bg-terracotta/50"/>
              <span>Et pour les mettre en cuisine, voir les recettes</span>
              <ArrowUpRight className="h-5 w-5 flex-shrink-0 self-center transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"/>
            </a>
          </div>
        </div>
      </section>

      {/* ──────────────────────────────  RECETTES  ────────────────────────────── */}
      <section id="recettes" className="relative scroll-mt-8 bg-sand">
        <div className="mx-auto max-w-[1400px] px-6 sm:px-10 lg:px-16">
          <div className="grid grid-cols-1 gap-8 py-20 lg:grid-cols-12 lg:py-28">
            <div className="lg:col-span-4">
              <p className="flex items-center gap-3 text-xs font-medium uppercase tracking-[0.28em] text-terracotta">
                <span className="h-px w-8 bg-terracotta/60"/>
                Le journal
              </p>
              <div className="mt-10 hidden lg:block">
                <SolarMotif className="h-28 w-28 text-olive/40" strokeWidth={0.9}/>
              </div>
            </div>
            <div className="lg:col-span-8">
              <h2 className="font-serif text-[clamp(2rem,4.5vw,3.5rem)] leading-[1.05] tracking-[-0.01em]">
                Des recettes healthy, simples et gourmandes
              </h2>
              <p className="mt-6 max-w-2xl text-lg leading-relaxed text-charcoal/75">
                La cuisine healthy n&apos;est pas une discipline — c&apos;est un plaisir qui se
                construit. Heliante partage ici des recettes accessibles, pensées pour le grand
                public : des ingrédients que l&apos;on reconnaît, des gestes que l&apos;on maîtrise,
                et des résultats qui donnent envie de revenir en cuisine.
              </p>
            </div>
          </div>

          {/* narrative journal — empty items, structure preserved */}
          <div className="border-t border-olive/25">
            <article className="grid grid-cols-1 gap-6 py-14 lg:grid-cols-12 lg:gap-10 lg:py-20">
              <div className="lg:col-span-2">
                <span className="font-serif text-2xl italic text-terracotta/80">01</span>
              </div>
              <div className="lg:col-span-8">
                <h3 className="font-serif text-[clamp(1.5rem,3vw,2.25rem)] leading-snug text-charcoal/85">
                  Chaque recette est une chronique — courte, gourmande, sans prétention.
                </h3>
                <p className="mt-4 max-w-xl text-base leading-relaxed text-charcoal/60">
                  Le journal prend forme autour d&apos;entrées en flux narratif : un titre, une
                  phrase d&apos;accroche, puis le renvoi vers les ingrédients et la préparation.
                  Une chronique que l&apos;on feuillette, pas une base de fiches.
                </p>
              </div>
              <div className="hidden lg:col-span-2 lg:flex lg:items-start lg:justify-end">
                <span className="text-xs uppercase tracking-[0.18em] text-charcoal/40">
                  À suivre
                </span>
              </div>
            </article>
            <div className="h-px w-full bg-olive/25"/>
          </div>

          {/* contextual cross-link — back to gamme */}
          <div className="py-16 lg:py-20">
            <a href="#gamme" className="group inline-flex max-w-full items-baseline gap-3 font-serif text-xl italic leading-snug text-olive transition-colors hover:text-terracotta sm:text-2xl">
              <span className="h-px w-10 flex-shrink-0 self-center bg-olive/50 transition-colors group-hover:bg-terracotta/50"/>
              <span>Pour accompagner ces recettes, découvrir la gamme</span>
              <ArrowUpRight className="h-5 w-5 flex-shrink-0 self-center transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"/>
            </a>
          </div>
        </div>
      </section>

      {/* ──────────────────────────────  RITUEL  ────────────────────────────── */}
      <section id="rituel" className="relative scroll-mt-8 overflow-hidden bg-sand">
        {/* tonal transition wash */}
        <div className="pointer-events-none absolute inset-x-0 top-0 h-24 bg-gradient-to-b from-ivory/60 to-transparent"/>
        <div className="mx-auto max-w-[1400px] px-6 sm:px-10 lg:px-16">
          <div className="py-24 lg:py-36">
            {/* manifesto heading — centered-left */}
            <div className="mx-auto max-w-3xl">
              <p className="flex items-center gap-3 text-xs font-medium uppercase tracking-[0.28em] text-terracotta">
                <span className="h-px w-8 bg-terracotta/60"/>
                Le rituel quotidien
              </p>
              <h2 className="mt-8 font-serif text-[clamp(2.25rem,5.5vw,4.25rem)] leading-[1.02] tracking-[-0.015em] text-charcoal">
                Compléter et cuisiner,
                <br />
                <span className="italic text-olive">un même geste</span>
              </h2>
              <div className="mt-8 h-px w-24 bg-terracotta/50"/>
              <p className="mt-8 font-serif text-[clamp(1.25rem,2.2vw,1.625rem)] leading-relaxed text-charcoal/80">
                Prendre un complément et préparer un repas sain ne sont pas deux mondes séparés.
                C&apos;est le même soin que l&apos;on s&apos;apporte, le même choix du naturel, la
                même attention à ce qui nous fait du bien. Heliante existe pour que ces deux gestes
                se retrouvent, simplement, dans votre quotidien.
              </p>
            </div>

            {/* two columns converging to central solar motif */}
            <div className="relative mt-20 lg:mt-28">
              {/* central motif */}
              <div className="relative z-10 mx-auto mb-16 flex max-w-[260px] flex-col items-center lg:absolute lg:left-1/2 lg:top-1/2 lg:mb-0 lg:max-w-[320px] lg:-translate-x-1/2 lg:-translate-y-1/2">
                <div className="relative aspect-square w-full">
                  <SolarMotif className="h-full w-full text-olive" strokeWidth={0.9}/>
                </div>
              </div>

              <div className="grid grid-cols-1 gap-16 lg:grid-cols-2 lg:gap-8">
                {ritualItems.map((item, i) => (<div key={item.title} className={"lg:py-8 " +
                (i === 0 ? "lg:pr-16 lg:text-right" : "lg:pl-16 lg:col-start-2")}>
                    <span className="font-serif text-sm italic text-terracotta/70">
                      {i === 0 ? "i." : "ii."}
                    </span>
                    <h3 className="mt-4 font-serif text-[clamp(1.5rem,3vw,2.25rem)] leading-snug text-charcoal">
                      {item.title}
                    </h3>
                    <p className="mt-4 max-w-md text-base leading-relaxed text-charcoal/70 lg:ml-auto">
                      {item.body}
                    </p>
                  </div>))}
              </div>

              {/* converging curves */}
              <svg className="pointer-events-none absolute inset-0 hidden h-full w-full lg:block" viewBox="0 0 1000 400" preserveAspectRatio="none" aria-hidden="true">
                <path d="M 60 80 C 300 80, 420 200, 500 200" fill="none" stroke="#6B7F4E" strokeWidth="1" opacity="0.35"/>
                <path d="M 940 320 C 700 320, 580 200, 500 200" fill="none" stroke="#6B7F4E" strokeWidth="1" opacity="0.35"/>
              </svg>
            </div>
          </div>
        </div>
      </section>

      {/* ──────────────────────────────  CLOSING  ────────────────────────────── */}
      
    </main>);
}
