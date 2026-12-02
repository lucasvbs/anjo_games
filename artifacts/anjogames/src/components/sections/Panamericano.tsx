import { CalendarDays, Download, ExternalLink, MapPin } from 'lucide-react';
import { FaInstagram } from 'react-icons/fa';
import { Button } from '@/components/ui/button';

// Conteúdo oficial do Media Kit PANAM 2027 (Fact Sheet e Manual de Marca da PAMESCO).
// Regras do manual: a PAMESCO é a organizadora; CBDEL e Instituto Anjo Games
// fazem a execução. Não publicar valores, premiações ou elencos antes da PAMESCO.

const IMG = '/images/panamericano';

const STATS = [
  { value: '4', label: 'Dias' },
  { value: '6', label: 'Nações' },
  { value: '6', label: 'Franquias' },
  { value: '3', label: 'Arenas' },
];

const PROGRAMME = [
  { day: '14 JAN', text: 'Cerimônia de abertura e início das competições' },
  { day: '15 JAN', text: 'Competições · Fórum Internacional, dia 1' },
  { day: '16 JAN', text: 'Semifinais · Fórum Internacional, dia 2' },
  { day: '17 JAN', text: 'Grandes finais, premiação e encerramento' },
];

const FRANCHISES = ['Tekken 8', 'Street Fighter', 'eFootball', 'PUBG Mobile', 'Dota 2', 'Honor of Kings'];

const NATIONS = [
  { name: 'Brasil', note: 'País-sede · todas as seis franquias', image: 'post-brasil.jpg' },
  { name: 'Colômbia', note: 'Todas as seis franquias', image: 'post-colombia.jpg' },
  { name: 'México', note: 'Tekken 8 · Street Fighter · eFootball · PUBG Mobile', image: 'post-mexico.jpg' },
  { name: 'Guatemala', note: 'Tekken 8 · Street Fighter · eFootball · PUBG Mobile', image: 'post-guatemala.jpg' },
  { name: 'Paraguai', note: 'Tekken 8 · Street Fighter · eFootball · PUBG Mobile', image: 'post-paraguai.jpg' },
  { name: 'Estados Unidos', note: 'Tekken 8 · Street Fighter · eFootball', image: 'post-estados-unidos.jpg' },
];

const LINKS = [
  {
    label: 'Fact Sheet oficial (PDF, inglês)',
    href: '/docs/PANAM2027_Fact_Sheet_EN.pdf',
    icon: Download,
    download: true,
  },
  { label: 'panamesports.com', href: 'https://panamesports.com', icon: ExternalLink },
  { label: '@panamesportsofficial', href: 'https://instagram.com/panamesportsofficial', icon: FaInstagram },
];

export function Panamericano() {
  return (
    <section
      id="panamericano"
      aria-labelledby="panamericano-heading"
      className="relative overflow-hidden border-y border-border bg-[#060B16] text-[#F3EFE6]"
    >
      {/* Fundo: Brasília, escurecida em direção ao azul-marinho, como pede o manual */}
      <div className="absolute inset-0" aria-hidden="true">
        <img
          src={`${IMG}/brasilia.jpg`}
          alt=""
          className="h-[640px] w-full object-cover opacity-50"
          loading="lazy"
          decoding="async"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#060B16]/40 via-[#0D1A32]/85 to-[#060B16]" />
      </div>

      <div className="container relative mx-auto px-4 py-20 md:px-6 md:py-28">
        {/* Cabeçalho */}
        <div className="mx-auto max-w-4xl text-center">
          <span className="font-mono text-xs font-bold uppercase tracking-[0.3em] text-[#C9A45C] sm:text-sm">
            Brasília recebe as Américas
          </span>
          <h2 id="panamericano-heading" className="sr-only">
            Campeonato Panamericano de Esports — Edição Brasil
          </h2>
          <img
            src={`${IMG}/logo-campeonato.png`}
            alt="Campeonato Panamericano de Esports 2027"
            className="mx-auto mt-8 w-full max-w-[640px]"
            loading="lazy"
            decoding="async"
          />
          <p className="mt-6 text-xl font-bold uppercase tracking-[0.2em] text-[#F3EFE6] md:text-2xl">
            Edição Brasil
          </p>

          <div className="mt-6 flex flex-col items-center justify-center gap-3 text-sm text-[#F3EFE6]/85 sm:flex-row sm:gap-8 md:text-base">
            <span className="inline-flex items-center gap-2">
              <CalendarDays aria-hidden="true" className="h-5 w-5 text-[#C9A45C]" />
              14 a 17 de janeiro de 2027
            </span>
            <span className="inline-flex items-center gap-2">
              <MapPin aria-hidden="true" className="h-5 w-5 text-[#C9A45C]" />
              Parque da Cidade, Brasília (DF)
            </span>
          </div>

          <p className="mx-auto mt-8 max-w-3xl text-base leading-relaxed text-[#F3EFE6]/80 md:text-lg">
            O Campeonato Panamericano de Esports — Edição Brasil traz a Brasília as seleções nacionais das
            Américas. Organizado pela PAMESCO, a Confederação Pan-Americana de Esportes Eletrônicos, e executado
            pela CBDEL e pelo Instituto Anjo Games, o Campeonato reúne seis franquias competitivas e um Fórum
            Internacional sobre o futuro dos Esports na região.
          </p>
        </div>

        {/* Números */}
        <dl className="mx-auto mt-14 grid max-w-4xl grid-cols-2 gap-px overflow-hidden rounded-2xl border border-[#C9A45C]/25 bg-[#C9A45C]/25 md:grid-cols-4">
          {STATS.map((s) => (
            <div key={s.label} className="bg-[#0D1A32]/90 px-6 py-6 text-center">
              <dt className="sr-only">{s.label}</dt>
              <dd>
                <span className="block text-5xl font-black text-[#C9A45C]">{s.value}</span>
                <span className="mt-1 block text-xs font-bold uppercase tracking-[0.25em] text-[#F3EFE6]/75">
                  {s.label}
                </span>
              </dd>
            </div>
          ))}
        </dl>

        {/* Programação + Franquias */}
        <div className="mx-auto mt-16 grid max-w-5xl gap-10 lg:grid-cols-2">
          <div>
            <h3 className="mb-6 text-sm font-bold uppercase tracking-[0.3em] text-[#C9A45C]">Programação</h3>
            <ol className="divide-y divide-[#F3EFE6]/10 rounded-2xl border border-[#F3EFE6]/10 bg-[#0D1A32]/60">
              {PROGRAMME.map((p) => (
                <li key={p.day} className="flex gap-5 px-5 py-4">
                  <span className="w-16 shrink-0 font-mono text-sm font-bold text-[#C9A45C]">{p.day}</span>
                  <span className="text-[#F3EFE6]/90">{p.text}</span>
                </li>
              ))}
            </ol>
          </div>

          <div>
            <h3 className="mb-6 text-sm font-bold uppercase tracking-[0.3em] text-[#C9A45C]">Franquias</h3>
            <ul className="grid grid-cols-2 gap-3">
              {FRANCHISES.map((f) => (
                <li
                  key={f}
                  className="rounded-xl border border-[#C9A45C]/30 bg-[#0D1A32]/60 px-4 py-4 text-center font-bold text-[#F3EFE6]"
                >
                  {f}
                </li>
              ))}
            </ul>
            <div className="mt-6 rounded-2xl border border-[#F3EFE6]/10 bg-[#0D1A32]/60 p-5">
              <p className="text-sm font-bold uppercase tracking-[0.2em] text-[#C9A45C]">
                Fórum Internacional · 15 e 16 de janeiro
              </p>
              <p className="mt-2 text-[#F3EFE6]/80">
                Governança, políticas públicas, educação, carreiras e inclusão nos Esports.
              </p>
            </div>
          </div>
        </div>

        {/* Nações */}
        <div className="mx-auto mt-20 max-w-6xl">
          <h3 className="mb-2 text-center text-sm font-bold uppercase tracking-[0.3em] text-[#C9A45C]">
            Seis nações · seis franquias
          </h3>
          <p className="mb-10 text-center text-[#F3EFE6]/70">
            Seleções nacionais das federações-membro da PAMESCO.
          </p>
          <ul className="grid grid-cols-2 gap-4 md:grid-cols-3 lg:gap-6">
            {NATIONS.map((n) => (
              <li key={n.name}>
                <a
                  href={`${IMG}/${n.image}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group block overflow-hidden rounded-2xl border border-[#F3EFE6]/10 bg-[#0D1A32] transition-colors hover:border-[#C9A45C]/60"
                >
                  <img
                    src={`${IMG}/${n.image}`}
                    alt={`Arte oficial da seleção: ${n.name}`}
                    className="aspect-[4/5] w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                    loading="lazy"
                    decoding="async"
                  />
                  <div className="p-4">
                    <p className="font-black uppercase tracking-wider text-[#F3EFE6]">{n.name}</p>
                    <p className="mt-1 text-xs text-[#F3EFE6]/65 sm:text-sm">{n.note}</p>
                  </div>
                </a>
              </li>
            ))}
          </ul>
        </div>

        {/* Links */}
        <div className="mx-auto mt-16 grid max-w-4xl grid-cols-1 gap-3 sm:grid-cols-3">
          {LINKS.map(({ label, href, icon: Icon, download }) => (
            <Button
              key={href}
              asChild
              variant="outline"
              size="lg"
              className="h-auto min-h-14 justify-between gap-3 whitespace-normal rounded-xl border-[#C9A45C]/50 bg-[#060B16]/60 px-5 py-4 text-[#F3EFE6] hover:bg-[#C9A45C] hover:text-[#060B16]"
            >
              <a
                href={href}
                {...(download ? { download: true } : { target: '_blank', rel: 'noopener noreferrer' })}
              >
                <span className="text-left leading-snug">
                  {label}
                  {!download && <span className="sr-only"> (abre em nova aba)</span>}
                </span>
                <Icon aria-hidden="true" className="h-4 w-4 shrink-0" />
              </a>
            </Button>
          ))}
        </div>

        <p className="mt-8 text-center font-mono text-xs tracking-wider text-[#F3EFE6]/55">
          #panamesports2027 #panamericanesports #brasilia2027
        </p>

        {/* Faixa de créditos oficial */}
        <div className="mx-auto mt-12 max-w-5xl overflow-hidden rounded-2xl border border-[#F3EFE6]/10">
          <img
            src={`${IMG}/creditos.jpg`}
            alt="Organização: PAMESCO. Execução: CBDEL e AnjoGames. Chancela: WESCO. Apoio governamental: GDF e Secretaria de Ciência, Tecnologia e Inovação do DF."
            className="w-full"
            loading="lazy"
            decoding="async"
          />
        </div>
      </div>
    </section>
  );
}
