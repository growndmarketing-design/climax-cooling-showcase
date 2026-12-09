import { createFileRoute } from "@tanstack/react-router";
import { WhatsAppFloat } from "../components/whatsapp-float";
import hero from "../assets/climax-tecnico-abertura.jpg.asset.json";
import logo from "../assets/climax-logo.png.asset.json";
import tecnico from "../assets/tecnico.jpg";
import sInstalacao from "../assets/s-instalacao.jpg";
import sManutencao from "../assets/s-manutencao.jpg";
import sPmoc from "../assets/s-pmoc.jpg";
import sVenda from "../assets/s-venda.jpg";

const WHATSAPP = "5547999154583";
const waLink = `https://wa.me/${WHATSAPP}?text=${encodeURIComponent("Olá! Gostaria de um orçamento com a Climax.")}`;

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Climax Refrigeração e Climatização | Bombinhas - SC" },
      { name: "description", content: "Instalação, manutenção e projetos de ar-condicionado em Bombinhas, Costa Esmeralda, Itapema, Balneário Camboriú e Vale do Itajaí." },
      { property: "og:title", content: "Climax Refrigeração e Climatização" },
      { property: "og:description", content: "Clima perfeito para casas, pousadas e comércios na Costa Esmeralda, Balneário Camboriú e Vale do Itajaí." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

const services = [
  { n: "01", title: "Instalação de ar-condicionado", text: "Split, multi-split, cassete e piso-teto, com acabamento limpo e tubulação discreta.", img: sInstalacao },
  { n: "02", title: "Manutenção e higienização", text: "Limpeza completa, preventiva e corretiva — ar puro e menos consumo de energia.", img: sManutencao },
  { n: "03", title: "Venda de aparelhos", text: "Ar-condicionado das melhores marcas com orientação para escolher a potência certa e instalação inclusa.", img: sVenda },
  { n: "04", title: "Projetos e PMOC", text: "Dimensionamento de sistemas e plano de manutenção para empresas.", img: sPmoc },
];

function Index() {
  return <Page />;
}

const reviews = [
  { name: "Mariana Souza", when: "há 2 semanas", color: "bg-ice", text: "Instalaram o split na nossa casa em Bombas com muito capricho. Pontuais, limpos e explicaram tudo. Recomendo!" },
  { name: "Ricardo Lima", when: "há 1 mês", color: "bg-brand-red", text: "Meu ar parou em plena temporada e resolveram no mesmo dia. Atendimento rápido e preço justo." },
  { name: "Fernanda Alves", when: "há 2 meses", color: "bg-primary", text: "Fizeram a higienização dos aparelhos da pousada. Ficou outro ar, sem cheiro e gelando muito melhor." },
];

function Page() {
  return (
    <div id="top" className="bg-background text-foreground">
      <header className="fixed inset-x-0 top-0 z-50 border-b-2 border-brand-red bg-primary/95 shadow-lg backdrop-blur-md">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-6 py-2 text-primary-foreground">
          <a href="#top" aria-label="Climax — início" className="flex shrink-0 items-center gap-3">
            <img src={logo.url} alt="Climax Refrigeração e Climatização" width={80} height={80} className="size-16 object-contain md:size-20" />
            <span className="hidden text-xs italic text-primary-foreground/80 lg:block">Bons ventos nos levam até você</span>
          </a>
          <nav className="hidden gap-10 text-base font-medium md:flex">
            <a href="#servicos" className="opacity-90 transition hover:text-ice hover:opacity-100">Serviços</a>
            <a href="#avaliacoes" className="opacity-90 transition hover:text-ice hover:opacity-100">Avaliações</a>
            <a href="#contato" className="opacity-90 transition hover:text-ice hover:opacity-100">Contato</a>
          </nav>
          <a href={waLink} target="_blank" rel="noreferrer" className="rounded-full bg-whatsapp px-5 py-2.5 text-sm font-semibold text-whatsapp-foreground transition hover:brightness-110">
            Orçamento
          </a>
        </div>
      </header>

      {/* Abertura */}
      <section className="relative flex min-h-[820px] scroll-mt-20 items-end overflow-hidden bg-primary md:min-h-[92vh]">
        <img src={hero.url} alt="Técnico realizando manutenção em ar-condicionado" width={1792} height={1008} fetchPriority="high" className="absolute inset-x-0 top-20 h-[380px] w-full object-cover object-[75%_center] md:top-0 md:h-full" />
        <div className="absolute inset-x-0 top-20 h-[380px] bg-linear-to-t from-primary via-transparent to-transparent md:inset-0 md:h-full md:from-primary md:via-primary/40 md:to-primary/10" />
        <div className="relative mx-auto w-full max-w-7xl px-6 pb-12 pt-[450px] text-primary-foreground md:pb-16 md:pt-40">
          <p className="mb-6 text-xs uppercase tracking-[0.3em] text-ice">Refrigeração & Climatização · Bombinhas – SC</p>
          <h1 className="max-w-4xl font-display text-5xl font-light leading-[1.02] md:text-8xl">
            Conserto de ar-condicionado em <em className="text-ice">Bombinhas e região!</em>
          </h1>
          <div className="mt-10 flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <p className="max-w-md text-primary-foreground/80">
              Instalação, manutenção e projetos para casas, pousadas e comércios — feito com cuidado, do primeiro contato ao último ajuste.
            </p>
            <a href={waLink} target="_blank" rel="noreferrer" className="inline-flex w-fit items-center gap-3 rounded-full bg-whatsapp px-7 py-4 text-sm font-semibold text-whatsapp-foreground shadow-lg transition hover:brightness-110">
              Solicitar orçamento grátis →
            </a>
          </div>
        </div>
      </section>

      {/* Sobre */}
      <section className="mx-auto grid max-w-7xl gap-12 px-6 py-24 md:grid-cols-2 md:items-center md:py-32">
        <img src={tecnico} alt="Técnico da Climax instalando condensadora" loading="lazy" className="aspect-[4/5] w-full rounded-sm object-cover" />
        <div>
          <p className="text-xs uppercase tracking-[0.3em] text-muted-foreground">Quem somos</p>
          <h2 className="mt-4 font-display text-4xl font-light leading-tight md:text-5xl">
            Maresia, calor e umidade pedem um cuidado <em>diferente</em>.
          </h2>
          <p className="mt-6 text-muted-foreground">
            A Climax conhece o clima do litoral catarinense. Escolhemos equipamentos e materiais que resistem à maresia, e entregamos instalações limpas, silenciosas e duráveis — com atendimento rápido, inclusive na alta temporada.
          </p>
          <dl className="mt-10 grid grid-cols-3 gap-6 border-t pt-8">
            {[["+1.500", "equipamentos instalados"], ["24h", "retorno no orçamento"], ["100%", "atendimento local"]].map(([v, l]) => (
              <div key={l}>
                <dt className="font-display text-3xl">{v}</dt>
                <dd className="mt-1 text-xs text-muted-foreground">{l}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* Região */}
      <section className="border-y bg-secondary">
        <div className="mx-auto flex max-w-7xl flex-col gap-4 px-6 py-10 md:flex-row md:items-center md:justify-between">
          <p className="text-xs uppercase tracking-[0.3em] text-muted-foreground">Onde atendemos</p>
          <ul className="flex flex-wrap gap-x-8 gap-y-2 font-display text-xl md:text-2xl">
            {["Bombinhas", "Ipanema", "Meia Praia", "Porto Belo", "Balneário Camboriú"].map((r) => (
              <li key={r}>{r}</li>
            ))}
          </ul>
        </div>
      </section>

      {/* Serviços */}
      <section id="servicos" className="bg-primary py-24 text-primary-foreground md:py-32">
        <div className="mx-auto max-w-7xl px-6">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <h2 className="max-w-xl font-display text-4xl font-light md:text-6xl">Serviços</h2>
            <p className="max-w-sm text-primary-foreground/70">Da casa de praia ao escritório, o conforto certo para cada ambiente.</p>
          </div>
          <div className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {services.map((s) => (
              <article key={s.n} className="group">
                <div className="overflow-hidden rounded-sm">
                  <img src={s.img} alt={s.title} loading="lazy" className="aspect-[4/5] w-full object-cover transition duration-700 group-hover:scale-105" />
                </div>
                <p className="mt-5 text-xs text-ice">{s.n}</p>
                <h3 className="mt-1 font-display text-2xl">{s.title}</h3>
                <p className="mt-2 text-sm text-primary-foreground/70">{s.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Avaliações */}
      <section id="avaliacoes" aria-labelledby="avaliacoes-titulo" className="mx-auto max-w-7xl px-6 py-24 md:py-32">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <h2 id="avaliacoes-titulo" className="font-display text-4xl font-light md:text-6xl">Avaliações</h2>
          <p className="max-w-sm text-muted-foreground">A experiência de quem confia na Climax.</p>
        </div>
        <p className="mt-6 text-xs text-muted-foreground">Avaliações ilustrativas de exemplo.</p>
        <div className="mt-8 grid gap-6 md:grid-cols-3">
          {reviews.map((r) => (
            <article key={r.name} className="rounded-2xl border bg-card p-6 shadow-xs">
              <div className="flex items-center gap-3">
                <span aria-hidden="true" className={`flex size-11 shrink-0 items-center justify-center rounded-full text-lg font-semibold text-primary-foreground ${r.color}`}>{r.name.charAt(0)}</span>
                <div className="min-w-0">
                  <h3 className="truncate font-medium">{r.name}</h3>
                  <p className="text-xs text-muted-foreground">{r.when}</p>
                </div>
              </div>
              <p className="mt-4 text-lg tracking-widest text-star" aria-label="5 de 5 estrelas">★★★★★</p>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{r.text}</p>
            </article>
          ))}
        </div>
      </section>

      {/* Contato */}
      <section id="contato" className="bg-sand">
        <div className="mx-auto flex max-w-7xl flex-col gap-10 px-6 py-24 md:flex-row md:items-center md:justify-between">
          <h2 className="max-w-2xl font-display text-4xl font-light leading-tight md:text-6xl">
            Vamos deixar seu ambiente <em>no clima certo</em>?
          </h2>
          <a href={waLink} target="_blank" rel="noreferrer" className="inline-flex w-fit rounded-full bg-whatsapp px-8 py-4 text-sm font-semibold text-whatsapp-foreground transition hover:brightness-110">
            Chamar no WhatsApp →
          </a>
        </div>
      </section>

      <footer className="border-t-2 border-brand-red bg-primary py-10 pb-28 text-sm text-primary-foreground/70">
        <div className="mx-auto flex max-w-7xl flex-col justify-between gap-4 px-6 md:flex-row md:items-center">
          <img src={logo.url} alt="Logo Climax Refrigeração e Climatização" width={112} height={112} loading="lazy" className="size-28 object-contain" />
          <span>Atendemos Bombinhas, Ipanema, Meia Praia, Porto Belo e Balneário Camboriú · SC</span>
        </div>
      </footer>

      <WhatsAppFloat />
    </div>
  );
}
