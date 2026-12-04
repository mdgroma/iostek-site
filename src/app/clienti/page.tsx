import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Clienti e prodotti realizzati",
  description:
    "Le app, le piattaforme e i gestionali realizzati da iOStek: i prodotti Mandascan, Symbiont e LookBridge, la Bibbia Riveduta per la Società Biblica in Italia, i sistemi AI per Moretto Giuseppe, le app enterprise per il fashion (Kering, Luxottica, Safilo), Acqua Dolomia, MoBank e MoPowered.",
  alternates: { canonical: "/clienti" },
};

function Dot() {
  return <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-accent"></span>;
}

function Tags({ items, dark = false }: { items: string[]; dark?: boolean }) {
  return (
    <div className="mt-5 flex flex-wrap gap-2">
      {items.map((t) => (
        <span
          key={t}
          className={
            dark
              ? "rounded-full border border-white/15 px-3 py-1 text-xs font-medium text-slate-300"
              : "rounded-full border border-ink/10 bg-white px-3 py-1 text-xs font-medium text-slate-600"
          }
        >
          {t}
        </span>
      ))}
    </div>
  );
}

function AppStoreBadge({ href, label }: { href: string; label: string }) {
  return (
    <a
      href={href}
      rel="noopener"
      aria-label={label}
      className="inline-flex items-center gap-2.5 rounded-xl bg-ink px-4 py-2.5 text-white transition-transform hover:scale-[1.03]"
    >
      <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d="M16.5 1.6c0 1.1-.4 2.1-1.2 3-.85.95-1.95 1.5-3 1.4-.12-1.05.42-2.2 1.2-3 .82-.86 2-1.46 3-1.4zM20.3 17c-.5 1.18-.78 1.7-1.5 2.8-1 1.52-2.4 3.4-4.13 3.4-1.5 0-1.9-.98-4-.98-2.07 0-2.5.96-4 1-1.7.04-3-1.66-4-3.18C-.13 16.6-.42 11.4 2 8.7c1.1-1.3 2.6-2.1 4.1-2.1 1.7 0 2.8 1 4.2 1 1.36 0 2.2-1 4.2-1 1.3 0 2.7.7 3.7 2-3.24 1.78-2.72 6.4.1 7.4z" />
      </svg>
      <span className="text-left leading-tight">
        <span className="block text-[10px] text-slate-300">Scarica su</span>
        <span className="block text-sm font-semibold">App Store</span>
      </span>
    </a>
  );
}

function BrowserFrame({ url, src, alt }: { url: string; src: string; alt: string }) {
  return (
    <div className="overflow-hidden rounded-2xl border border-ink/5 bg-white ring-card">
      <div className="flex items-center gap-1.5 border-b border-ink/5 px-4 py-2.5">
        <span className="h-2 w-2 rounded-full bg-rose-300"></span>
        <span className="h-2 w-2 rounded-full bg-amber-300"></span>
        <span className="h-2 w-2 rounded-full bg-emerald-300"></span>
        <span className="ml-3 font-mono text-[11px] text-slate-400">{url}</span>
      </div>
      <img src={src} alt={alt} className="w-full" loading="lazy" />
    </div>
  );
}

function Phone({ src, alt, className = "" }: { src: string; alt: string; className?: string }) {
  return (
    <img
      src={src}
      alt={alt}
      loading="lazy"
      className={`w-full rounded-[1.7rem] shadow-[0_20px_50px_rgba(26,24,19,0.2)] ring-1 ring-ink/10 ${className}`}
    />
  );
}

const ENTERPRISE = [
  {
    period: "2004 → 2008",
    title: "Vitria Technology",
    role: "Integrazione enterprise e processi (EAI/BPM)",
    clients: ["Fastweb", "Genertel", "Banca Generali", "Gruppo Gucci", "Riello", "CSE Bologna", "Phoenix Informatica Bancaria"],
  },
  {
    period: "2001 → 2003",
    title: "SeeBeyond (oggi Oracle)",
    role: "Riferimento tecnico per il Sud Europa",
    clients: ["Banca IMI", "Blu", "AEM Milano", "ASM Brescia"],
  },
  {
    period: "2000 → 2001",
    title: "MicroStrategy",
    role: "Data warehouse e business intelligence",
    clients: ["Telecom Italia", "Alitalia"],
  },
  {
    period: "1989 → 2000",
    title: "Sistemi bancari mainframe",
    role: "Centrale rischi, estero, bancomat, migrazioni",
    clients: ["Banca di Roma", "BNL", "ICCREA", "Casse di Risparmio"],
  },
];

export default function ClientiPage() {
  return (
    <>
      {/* HERO */}
      <section className="glow-paper relative overflow-hidden">
        <div className="absolute inset-0 dotgrid"></div>
        <div className="relative mx-auto max-w-6xl px-6 py-20">
          <p className="eyebrow text-accent-deep">Clienti e prodotti realizzati</p>
          <h1 className="mt-3 max-w-4xl text-[2.6rem] font-semibold leading-[1.04] tracking-tight sm:text-6xl">
            Software arrivato in produzione, <span className="text-accent-deep">per chi</span> e con quali risultati.
          </h1>
          <p className="mt-5 max-w-2xl text-lg leading-relaxed text-slate-600">
            App negli store, gestionali che le aziende usano ogni giorno, sistemi AI installati
            in casa del cliente e i prodotti che sviluppiamo e vendiamo a nostro nome. Una
            selezione di quello che abbiamo costruito dal 1989 a oggi.
          </p>
          <div className="mt-8 flex flex-wrap gap-3 text-sm font-semibold">
            <a href="#prodotti" className="rounded-full border border-ink/15 px-5 py-2.5 text-ink transition-colors hover:bg-ink/5">I nostri prodotti</a>
            <a href="#clienti" className="rounded-full border border-ink/15 px-5 py-2.5 text-ink transition-colors hover:bg-ink/5">App e piattaforme per i clienti</a>
            <a href="#enterprise" className="rounded-full border border-ink/15 px-5 py-2.5 text-ink transition-colors hover:bg-ink/5">Enterprise e banche</a>
          </div>
        </div>
      </section>

      {/* LOGHI */}
      <section className="border-y border-ink/5 bg-white">
        <div className="mx-auto max-w-6xl px-6 py-10">
          <p className="eyebrow text-slate-500">In questa pagina</p>
          <div className="mt-6 flex flex-wrap items-center gap-x-10 gap-y-6">
            <img src="/clienti/kering.svg" alt="Kering" className="h-9 w-auto opacity-70 grayscale" />
            <img src="/clienti/luxottica.svg" alt="Luxottica" className="h-6 w-auto opacity-70 grayscale" />
            <img src="/clienti/safilo.svg" alt="Safilo" className="h-9 w-auto opacity-70 grayscale" />
            <img src="/clienti/dolomia.webp" alt="Acqua Dolomia" className="h-10 w-auto opacity-80 grayscale" />
            <span className="flex items-center gap-2 text-sm font-semibold text-slate-500">
              <img src="/clienti/bibbia-icon.webp" alt="" className="h-9 w-9 rounded-lg" />
              Società Biblica in Italia
            </span>
            <img src="/clienti/moretto.webp" alt="Moretto" className="h-7 w-auto opacity-70 grayscale" />
            <span className="inline-flex h-12 items-center rounded-xl bg-ink px-3 opacity-80 grayscale">
              <img src="/clienti/mobank.webp" alt="MoBank" className="h-9 w-auto" />
            </span>
            <img src="/clienti/mopowered.webp" alt="MoPowered" className="h-8 w-auto opacity-70 grayscale" />
          </div>
        </div>
      </section>

      {/* PRODOTTI */}
      <section id="prodotti" className="scroll-mt-20 bg-paper">
        <div className="mx-auto max-w-6xl px-6 py-20">
          <p className="eyebrow text-accent-deep">I nostri prodotti</p>
          <h2 className="mt-3 max-w-3xl text-4xl font-semibold tracking-tight sm:text-5xl">
            Tre prodotti nostri, pubblicati e mantenuti da noi.
          </h2>
          <p className="mt-5 max-w-2xl text-lg text-slate-600">
            Li progettiamo, li mettiamo sugli store e ne gestiamo infrastruttura, pagamenti e
            assistenza. È lo stesso lavoro che facciamo per i clienti.
          </p>

          <div className="mt-12 grid gap-6 lg:grid-cols-3">
            {/* Mandascan */}
            <article className="ring-card flex flex-col overflow-hidden rounded-3xl border border-ink/5 bg-white">
              <div className="flex h-64 items-start justify-center overflow-hidden bg-gradient-to-br from-[#e8eefc] to-[#f6f8ff] px-10 pt-8">
                <img src="/mandascan-mobile.png" alt="L'app Mandascan su iPhone: procedure guidate e pratiche assegnate dallo studio" className="w-44 rounded-t-[1.6rem] ring-1 ring-ink/10" loading="lazy" />
              </div>
              <div className="flex flex-1 flex-col p-7">
                <div className="flex items-center gap-3">
                  <img src="/clienti/mandascan-icon.webp" alt="" className="h-11 w-11 rounded-xl ring-1 ring-ink/10" />
                  <div>
                    <h3 className="text-xl font-semibold">Mandascan</h3>
                    <div className="eyebrow text-slate-500">SaaS · iOS · Android</div>
                  </div>
                </div>
                <p className="mt-4 text-sm leading-relaxed text-slate-600">
                  Firma elettronica e gestione documentale per commercialisti, avvocati e
                  amministratori: lo studio assegna la pratica, il cliente compila, firma e
                  allega dal telefono. Solleciti automatici e raccomandate incluse.
                </p>
                <Tags items={["React", "Node.js", "Supabase", "Swift", "Kotlin"]} />
                <div className="mt-auto flex flex-wrap items-center gap-x-5 gap-y-2 pt-6 text-sm font-semibold text-accent-deep">
                  <a href="https://mandascan.com" rel="noopener" className="underline-offset-4 hover:underline">mandascan.com →</a>
                  <a href="https://apps.apple.com/it/app/mandascan/id6763728851" rel="noopener" className="underline-offset-4 hover:underline">App Store</a>
                  <a href="https://play.google.com/store/apps/details?id=com.iostek.mandascan" rel="noopener" className="underline-offset-4 hover:underline">Google Play</a>
                </div>
              </div>
            </article>

            {/* Symbiont */}
            <article className="ring-card flex flex-col overflow-hidden rounded-3xl border border-ink/5 bg-white">
              <div className="flex h-64 items-end overflow-hidden bg-[#1c1c1e] pl-8 pt-8">
                <img src="/symbiont-app.webp" alt="L'applicazione Symbiont: la mappa di un sistema con i suoi componenti" className="h-full w-auto max-w-none rounded-tl-xl object-cover object-left-top" loading="lazy" />
              </div>
              <div className="flex flex-1 flex-col p-7">
                <div className="flex items-center gap-3">
                  <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#1c1c1e]">
                    <img src="/clienti/symbiont-logo.svg" alt="" className="w-8" />
                  </span>
                  <div>
                    <h3 className="text-xl font-semibold">Symbiont</h3>
                    <div className="eyebrow text-slate-500">Mac · Windows · Linux</div>
                  </div>
                </div>
                <p className="mt-4 text-sm leading-relaxed text-slate-600">
                  Per le software house che sviluppano con l&apos;AI: documenta ogni sistema mentre
                  viene costruito, custodisce le chiavi di accesso in un archivio cifrato e
                  garantisce la continuità anche quando chi l&apos;ha realizzato non è disponibile.
                </p>
                <Tags items={["App desktop", "Vault cifrato", "Continuità operativa"]} />
                <div className="mt-auto flex flex-wrap items-center gap-x-5 gap-y-2 pt-6 text-sm font-semibold text-accent-deep">
                  <a href="https://getsymbiont.com/it/" rel="noopener" className="underline-offset-4 hover:underline">getsymbiont.com →</a>
                  <a href="https://getsymbiont.com/it/scarica.html" rel="noopener" className="underline-offset-4 hover:underline">Download</a>
                </div>
              </div>
            </article>

            {/* LookBridge */}
            <article className="ring-card flex flex-col overflow-hidden rounded-3xl border border-ink/5 bg-white">
              <div className="flex h-64 items-start justify-center gap-4 overflow-hidden bg-gradient-to-br from-[#2a1d1b] to-[#151517] px-8 pt-8">
                <img src="/clienti/lookbridge-home.webp" alt="LookBridge: la schermata principale con lettore, traduttore e anteprima" className="w-36 rounded-t-[1.4rem] ring-1 ring-white/10" loading="lazy" />
                <img src="/clienti/lookbridge-shoot.webp" alt="LookBridge: le impostazioni da riportare nel menu della fotocamera" className="mt-8 w-36 rounded-t-[1.4rem] ring-1 ring-white/10" loading="lazy" />
              </div>
              <div className="flex flex-1 flex-col p-7">
                <div className="flex items-center gap-3">
                  <img src="/clienti/lookbridge-icon.webp" alt="" className="h-11 w-11 rounded-xl ring-1 ring-ink/10" />
                  <div>
                    <h3 className="text-xl font-semibold">LookBridge</h3>
                    <div className="eyebrow text-slate-500">iPhone · iPad</div>
                  </div>
                </div>
                <p className="mt-4 text-sm leading-relaxed text-slate-600">
                  Per chi fotografa: un coach AI guarda una foto e spiega come ricreare quel look
                  con la propria fotocamera, con i settaggi scritti nel linguaggio del menu.
                  Lettura delle ricette Fujifilm e Ricoh dall&apos;EXIF e collegamento Bluetooth alla Ricoh GR.
                </p>
                <Tags items={["SwiftUI", "AI on-device e cloud", "Bluetooth LE"]} />
                <div className="mt-auto flex flex-wrap items-center gap-x-5 gap-y-2 pt-6 text-sm font-semibold text-accent-deep">
                  <a href="https://apps.apple.com/it/app/lookbridge/id6780311339" rel="noopener" className="underline-offset-4 hover:underline">App Store →</a>
                </div>
              </div>
            </article>
          </div>

          {/* STENOGRAFIA · R&S */}
          <div id="stenografia" className="ring-card mt-16 scroll-mt-24 overflow-hidden rounded-[2rem] border border-ink/5 bg-white">
            <div className="grid gap-10 px-8 py-12 sm:px-12 lg:grid-cols-[1fr_1.05fr] lg:items-center">
              <div>
                <div className="flex flex-wrap items-center gap-3">
                  <span className="eyebrow text-accent-deep">Ricerca e sviluppo</span>
                  <span className="rounded-full bg-accent/10 px-3 py-1 text-xs font-semibold text-accent-deep">Presto su App Store</span>
                </div>
                <h3 className="mt-3 text-3xl font-semibold tracking-tight sm:text-4xl">Steno e Gregg: la stenografia scritta a mano, letta dall&apos;AI.</h3>
                <p className="mt-5 text-lg leading-relaxed text-slate-600">
                  Due app per iPad, una per la stenografia italiana e una per il sistema Gregg
                  inglese. Si scrive con la Apple Pencil su un foglio a righe, come su un
                  taccuino, e l&apos;app restituisce il testo in chiaro.
                </p>
                <div className="mt-6 space-y-3 text-sm text-slate-600">
                  <div className="flex items-start gap-3"><Dot /><span><strong className="font-semibold text-ink">Un modello addestrato da noi:</strong> un riconoscitore visivo legge ogni segno e un modello linguistico ricostruisce la frase con le regole del sistema stenografico.</span></div>
                  <div className="flex items-start gap-3"><Dot /><span><strong className="font-semibold text-ink">Un dataset costruito a mano:</strong> 3.459 segni ridisegnati uno a uno da uno stenografo a partire da un manuale, più le correzioni fatte nell&apos;app, che tornano al modello.</span></div>
                  <div className="flex items-start gap-3"><Dot /><span><strong className="font-semibold text-ink">Audio collegato ai segni:</strong> la registrazione procede insieme alla scrittura; toccando un segno si riascolta quel momento.</span></div>
                  <div className="flex items-start gap-3"><Dot /><span><strong className="font-semibold text-ink">Dati sul dispositivo:</strong> note e audio restano sull&apos;iPad; al server arrivano solo le immagini dei segni da leggere.</span></div>
                </div>
                <Tags items={["SwiftUI", "PencilKit", "TrOCR", "LLM locale", "iPad"]} />
              </div>
              <div className="rounded-3xl bg-paper p-5 sm:p-7">
                <div className="overflow-hidden rounded-[1.4rem] border-[6px] border-ink bg-white shadow-[0_20px_50px_rgba(26,24,19,0.18)]">
                  <img src="/clienti/steno-ipad.webp" alt="L'app Steno su iPad: a sinistra il foglio a righe con i segni stenografici, a destra la trascrizione in italiano" className="w-full" loading="lazy" />
                </div>
                <p className="mt-4 text-xs text-slate-500">L&apos;app Steno su iPad: a sinistra il foglio con i segni scritti a mano, a destra la trascrizione.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CLIENTI */}
      <section id="clienti" className="scroll-mt-20 bg-white">
        <div className="mx-auto max-w-6xl px-6 py-20">
          <p className="eyebrow text-accent-deep">App e piattaforme per i clienti</p>
          <h2 className="mt-3 max-w-3xl text-4xl font-semibold tracking-tight sm:text-5xl">
            Dal singolo studio al gruppo internazionale.
          </h2>

          {/* BIBBIA */}
          <div id="bibbia" className="mt-14 scroll-mt-24 overflow-hidden rounded-[2rem] bg-[#f4ecdc]">
            <div className="grid items-center gap-10 px-8 py-12 sm:px-12 lg:grid-cols-[1fr_1.05fr]">
              <div>
                <div className="flex items-center gap-4">
                  <img src="/clienti/bibbia-icon.webp" alt="Icona dell'app Bibbia Riveduta" className="h-16 w-16 rounded-2xl ring-1 ring-ink/10" />
                  <div>
                    <div className="eyebrow text-[#8a3b33]">Società Biblica in Italia</div>
                    <h3 className="text-3xl font-semibold tracking-tight">Bibbia Riveduta</h3>
                  </div>
                </div>
                <p className="mt-6 text-lg leading-relaxed text-slate-700">
                  L&apos;app ufficiale della Società Biblica in Italia per il centenario della
                  versione Riveduta di Giovanni Luzzi (1924). L&apos;abbiamo riscritta da zero in
                  due versioni native, iOS e Android, con la stessa specifica.
                </p>
                <div className="mt-6 space-y-3 text-sm text-slate-700">
                  <div className="flex items-start gap-3"><Dot /><span><strong className="font-semibold text-ink">Leggi:</strong> Antico e Nuovo Testamento completi, quattro temi, carattere e interlinea regolabili. Tutto il testo è nell&apos;app e funziona senza connessione.</span></div>
                  <div className="flex items-start gap-3"><Dot /><span><strong className="font-semibold text-ink">Ascolta:</strong> audiolibro con voce italiana che evidenzia il versetto in lettura, anche a schermo spento.</span></div>
                  <div className="flex items-start gap-3"><Dot /><span><strong className="font-semibold text-ink">Cerca:</strong> ricerca istantanea in tutta la Bibbia e salto diretto a riferimenti come «Gv 3,16».</span></div>
                  <div className="flex items-start gap-3"><Dot /><span><strong className="font-semibold text-ink">Ogni giorno:</strong> Parola del giorno, evidenziazioni, note e segnalibri. Nessuna registrazione, nessuna pubblicità.</span></div>
                </div>
                <Tags items={["SwiftUI", "Kotlin · Jetpack Compose", "SQLite full-text", "iPhone · iPad · Android"]} />
                <div className="mt-7 flex flex-wrap items-center gap-4">
                  <AppStoreBadge href="https://apps.apple.com/it/app/bibbia-riveduta/id6479379152" label="Scarica Bibbia Riveduta su App Store" />
                  <span className="text-sm text-slate-600">Versione Android in pubblicazione su Google Play.</span>
                </div>
              </div>
              <div className="grid grid-cols-3 items-start gap-4 sm:gap-5">
                <Phone src="/clienti/bibbia-cerca.webp" alt="Bibbia Riveduta: la ricerca in tutto il testo" className="mt-8" />
                <Phone src="/clienti/bibbia-leggi.webp" alt="Bibbia Riveduta: la lettura del primo capitolo della Genesi" />
                <Phone src="/clienti/bibbia-ascolta.webp" alt="Bibbia Riveduta: la Parola del giorno e l'audiolibro in ascolto" className="mt-8" />
              </div>
            </div>
          </div>

          {/* MORETTO */}
          <div id="moretto" className="mt-20 scroll-mt-24">
            <div className="grid gap-8 lg:grid-cols-[0.8fr_1.2fr] lg:items-end">
              <div>
                <img src="/clienti/moretto.webp" alt="Moretto" className="mb-5 block h-9 w-auto mix-blend-multiply" loading="lazy" />
                <div className="eyebrow text-accent-deep">Moretto Giuseppe SRL · Pordenone</div>
                <h3 className="mt-2 text-3xl font-semibold tracking-tight sm:text-4xl">Tre progetti AI per un&apos;impresa di demolizioni e bonifiche.</h3>
              </div>
              <p className="text-lg leading-relaxed text-slate-600">
                Moretto si occupa di demolizioni, bonifiche e smaltimento rifiuti. Dal 2026
                seguiamo l&apos;azienda come consulenti per l&apos;AI e sviluppatori: tre sistemi
                che girano su hardware installato in sede, con i dati che restano in azienda.
              </p>
            </div>

            <div className="mt-10 grid gap-6 lg:grid-cols-3">
              <article className="flex flex-col">
                <BrowserFrame url="preventivi" src="/clienti/moretto-preventivi.webp" alt="Bozza di preventivo generata dal sistema, con la fonte di ogni prezzo e il livello di confidenza" />
                <div className="eyebrow mt-6 text-slate-500">01</div>
                <h4 className="mt-1 text-xl font-semibold">Preventivi con l&apos;AI</h4>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">
                  Un agente legge la richiesta, ritrova i lavori simili nell&apos;archivio storico e
                  prepara la bozza su carta intestata. I prezzi arrivano da un listino
                  deterministico: il modello linguistico non li genera mai. Il preventivista
                  rivede, corregge e manda in firma con Mandascan.
                </p>
                <Tags items={["LLM locale", "PydanticAI", "SQLite", "Telegram"]} />
              </article>

              <article className="flex flex-col">
                <BrowserFrame url="analisi" src="/clienti/moretto-analisi.webp" alt="Registro delle analisi di laboratorio con stato e scadenza di ogni rapporto" />
                <div className="eyebrow mt-6 text-slate-500">02</div>
                <h4 className="mt-1 text-xl font-semibold">Registro delle analisi di laboratorio</h4>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">
                  Applicazione web che sostituisce il foglio di calcolo: campionamenti,
                  classificazione dei rifiuti con codice EER, rapporti di prova, stati e
                  scadenze, con lo storico di ogni cantiere.
                </p>
                <Tags items={["Next.js", "Python", "Workflow"]} />
              </article>

              <article className="flex flex-col">
                <div className="ink-section relative flex aspect-[3/2] flex-col justify-center overflow-hidden rounded-2xl px-7 text-paper ring-card">
                  <div className="absolute inset-0 dotgrid-light"></div>
                  <div className="relative space-y-2.5 font-mono text-[12px] text-slate-300">
                    <div className="flex items-center gap-2.5"><span className="h-2 w-2 rounded-full bg-accent2"></span>Server GPU in sede</div>
                    <div className="flex items-center gap-2.5"><span className="h-2 w-2 rounded-full bg-accent2"></span>Modello open source per i dipendenti</div>
                    <div className="flex items-center gap-2.5"><span className="h-2 w-2 rounded-full bg-accent2"></span>Dati sensibili offuscati prima del cloud</div>
                  </div>
                </div>
                <div className="eyebrow mt-6 text-slate-500">03</div>
                <h4 className="mt-1 text-xl font-semibold">L&apos;AI dell&apos;azienda, in sede</h4>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">
                  Un server di inferenza con GPU e un modello open source a disposizione dei
                  dipendenti, più un motore che offusca i dati sensibili prima di qualsiasi uso
                  di servizi AI esterni, in linea con AI Act e GDPR.
                </p>
                <Tags items={["On-premise", "llama.cpp", "AI Act · GDPR"]} />
              </article>
            </div>
            <p className="mt-6 text-xs text-slate-500">Le schermate vengono dalla versione dimostrativa, con dati di fantasia.</p>
          </div>

          {/* FASHION / DSGROUP */}
          <div id="fashion" className="ink-section relative mt-20 scroll-mt-24 overflow-hidden rounded-[2rem] text-paper">
            <div className="absolute inset-0 dotgrid-light"></div>
            <div className="relative grid gap-10 px-8 py-12 sm:px-12 lg:grid-cols-[1fr_1fr] lg:items-center">
              <div>
                <div className="eyebrow text-accent2">Per DSGROUP SpA · 2021 → 2026</div>
                <h3 className="mt-2 text-3xl font-semibold tracking-tight sm:text-4xl">App iPad enterprise per i grandi gruppi dell&apos;occhialeria e del fashion.</h3>
                <p className="mt-5 text-lg leading-relaxed text-slate-300">
                  Come sviluppatore iOS senior nel team di DSGROUP, ho lavorato alle
                  applicazioni che le reti vendita di Kering, Luxottica e Safilo usano su iPad
                  per gestire clienti e ordini, collegate a un backend multicanale e multicliente.
                </p>
                <Tags dark items={["Swift", "Objective-C", "UIKit", "MVVM", "SQLite"]} />
              </div>
              <div>
                <div className="flex flex-wrap items-center gap-x-10 gap-y-6">
                  <img src="/clienti/kering.svg" alt="Kering" className="h-11 w-auto brightness-0 invert" />
                  <img src="/clienti/luxottica.svg" alt="Luxottica" className="h-7 w-auto brightness-0 invert" />
                  <img src="/clienti/safilo.svg" alt="Safilo" className="h-11 w-auto brightness-0 invert" />
                </div>
                <div className="mt-8 space-y-4 text-sm text-slate-300">
                  <div className="flex items-start gap-3"><Dot /><span><strong className="font-semibold text-white">Kering e Safilo:</strong> manutenzione ordinaria delle applicazioni e sviluppo delle nuove funzionalità richieste dal cliente.</span></div>
                  <div className="flex items-start gap-3"><Dot /><span><strong className="font-semibold text-white">Kering:</strong> re-engineering di una grande applicazione iOS ferma da oltre otto anni su librerie deprecate, riportata su una base moderna.</span></div>
                  <div className="flex items-start gap-3"><Dot /><span><strong className="font-semibold text-white">Luxottica:</strong> applicazioni iPad di self-provisioning e order management per la forza vendita.</span></div>
                  <div className="flex items-start gap-3"><Dot /><span><strong className="font-semibold text-white">Migrazione tecnica:</strong> passaggio da UIWebView a WKWebView con un bridge JavaScript nativo.</span></div>
                </div>
                <p className="mt-6 text-xs text-slate-400">Applicazioni interne coperte da riservatezza: non pubblichiamo schermate.</p>
              </div>
            </div>
          </div>

          {/* DOLOMIA + UK */}
          <div className="mt-20 grid gap-6 lg:grid-cols-3">
            <article id="dolomia" className="ring-card scroll-mt-24 rounded-3xl border border-ink/5 bg-white p-8">
              <img src="/clienti/dolomia.webp" alt="Acqua Dolomia" className="h-14 w-auto" loading="lazy" />
              <div className="eyebrow mt-6 text-accent-deep">Acqua Dolomia</div>
              <h3 className="mt-1 text-2xl font-semibold">Gestionale per la forza vendita</h3>
              <p className="mt-3 text-sm leading-relaxed text-slate-600">
                Applicazione web per la rete commerciale dell&apos;acqua minerale delle Dolomiti
                Friulane: agenti, contratti e listini in un unico posto. Sviluppo, hosting e
                manutenzione a nostro carico.
              </p>
              <Tags items={["Web app", "Hosting gestito", "Manutenzione"]} />
            </article>

            <article id="mobank" className="ring-card scroll-mt-24 rounded-3xl border border-ink/5 bg-white p-8">
              <div className="flex h-16 items-center">
                <span className="inline-flex h-16 items-center rounded-2xl bg-ink px-4">
                  <img src="/clienti/mobank.webp" alt="MoBank" className="h-12 w-auto" loading="lazy" />
                </span>
                <span className="ml-3 text-sm font-medium text-slate-400">UK</span>
              </div>
              <div className="eyebrow mt-6 text-accent-deep">Mobile banking</div>
              <h3 className="mt-1 text-2xl font-semibold">La banca sul telefono, nel 2009</h3>
              <p className="mt-3 text-sm leading-relaxed text-slate-600">
                MoBank arrivò su iPhone nel 2009 e la stampa di settore la presentò come il
                primo servizio bancario e di pagamento solo mobile del Regno Unito. Ne abbiamo
                curato la progettazione e lo sviluppo iOS.
              </p>
              <Tags items={["iOS", "Objective-C", "Mobile banking"]} />
            </article>

            <article id="mopowered" className="ring-card scroll-mt-24 rounded-3xl border border-ink/5 bg-white p-8">
              <div className="flex h-16 items-center">
                <img src="/clienti/mopowered.webp" alt="MoPowered" className="h-11 w-auto" loading="lazy" />
                <span className="ml-3 text-sm font-medium text-slate-400">UK</span>
              </div>
              <div className="eyebrow mt-6 text-accent-deep">Mobile commerce</div>
              <h3 className="mt-1 text-2xl font-semibold">Oltre 100 siti mobile per il retail</h3>
              <p className="mt-3 text-sm leading-relaxed text-slate-600">
                La piattaforma di mobile commerce nata dal gruppo MoBank, poi quotata
                all&apos;AIM di Londra. Per MoPowered abbiamo realizzato più di cento siti mobile
                per e-commerce e negozi, coordinando un team internazionale di oltre venti sviluppatori.
              </p>
              <Tags items={["Mobile web", "E-commerce", "Team di 20+ sviluppatori"]} />
            </article>
          </div>

          {/* ALTRI */}
          <div className="mt-6 grid gap-6 md:grid-cols-3">
            <div className="rounded-3xl border border-ink/5 bg-paper p-7">
              <a href="https://www.first-class.org.uk/" rel="noopener" className="mb-5 inline-flex h-14 items-center rounded-xl bg-ink px-4">
                <img src="/clienti/first-class.png" alt="First Class Tailored Solutions" className="h-8 w-auto" loading="lazy" />
              </a>
              <div className="eyebrow text-slate-500">UK · dal 2021</div>
              <h3 className="mt-1 text-lg font-semibold">First Class Tailored Solutions</h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">Piattaforma gestionale per una società di tutoring scolastico: anagrafiche, lezioni, presenze, report e ore fatturabili. Manutenzione e servizio gestito su Azure.</p>
            </div>
            <div className="rounded-3xl border border-ink/5 bg-paper p-7">
              <img src="/clienti/wndirect.png" alt="wnDirect" className="mb-5 block h-14 w-14 rounded-xl" loading="lazy" />
              <div className="eyebrow text-slate-500">UK</div>
              <h3 className="mt-1 text-lg font-semibold">WnDirect</h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">Portali web per la logistica e le spedizioni internazionali dell&apos;e-commerce.</p>
            </div>
            <div className="rounded-3xl border border-ink/5 bg-paper p-7">
              <img src="/clienti/dontworry.webp" alt="Don&apos;t Worry Records" className="mb-5 block h-14 w-auto mix-blend-multiply" loading="lazy" />
              <div className="eyebrow text-slate-500">Italia · dal 2024</div>
              <h3 className="mt-1 text-lg font-semibold">Don&apos;t Worry Records</h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">Nuovo sito dell&apos;etichetta con catalogo musicale, licenze online, radio e podcast, sul nostro server gestito insieme a oltre dieci siti di altre PMI.</p>
            </div>
          </div>
        </div>
      </section>

      {/* ENTERPRISE */}
      <section id="enterprise" className="scroll-mt-20 bg-paper">
        <div className="mx-auto max-w-6xl px-6 py-20">
          <p className="eyebrow text-accent-deep">Enterprise e banche</p>
          <h2 className="mt-3 max-w-3xl text-4xl font-semibold tracking-tight sm:text-5xl">
            Prima del mobile: vent&apos;anni di integrazione e sistemi bancari.
          </h2>
          <p className="mt-5 max-w-2xl text-lg text-slate-600">
            I progetti seguiti da Marco De Girolamo come solution engineer per i produttori di
            middleware della Silicon Valley e, prima ancora, come lead developer su mainframe.
          </p>
          <div className="mt-12 grid gap-6 md:grid-cols-2">
            {ENTERPRISE.map((e) => (
              <div key={e.title} className="ring-card rounded-3xl border border-ink/5 bg-white p-7">
                <div className="eyebrow text-accent-deep">{e.period}</div>
                <h3 className="mt-1 text-xl font-semibold">{e.title}</h3>
                <p className="mt-1 text-sm text-slate-600">{e.role}</p>
                <Tags items={e.clients} />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-paper">
        <div className="mx-auto max-w-5xl px-6 pb-24">
          <div className="relative overflow-hidden rounded-[2rem] text-paper" style={{ background: "#131922" }}>
            <div className="px-8 py-16 text-center sm:px-16">
              <h2 className="text-4xl font-semibold tracking-tight sm:text-5xl">Il prossimo può essere il tuo.</h2>
              <p className="mx-auto mt-4 max-w-xl text-lg text-slate-300">Raccontaci cosa vuoi costruire o automatizzare: capiamo insieme se e come possiamo aiutarti.</p>
              <Link href="/contatti" className="mt-8 inline-flex items-center gap-2 rounded-full bg-accent px-7 py-3.5 text-base font-semibold text-[#04211F] transition-transform hover:scale-[1.03]">Parliamone →</Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
