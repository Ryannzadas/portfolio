import Image from "next/image";
import { ArrowDown } from "lucide-react";
import { profile } from "@/content/dados";

/** Miniatura de um projeto encaixada no meio da frase. */
function Janela({ capa, site, nome, foco, zoom, atraso }: { capa: string; site: string; nome: string; foco: string; zoom: number; atraso: number }) {
  return (
    <a
      href={site}
      target="_blank"
      rel="noreferrer"
      aria-label={`Abrir ${nome}`}
      title={nome}
      className="janela abrir"
      style={{ "--foco": foco, "--zoom": zoom, "--d": `${atraso}s` } as React.CSSProperties}
    >
      <Image src={capa} alt="" width={640} height={400} sizes="420px" priority />
    </a>
  );
}

export function Hero() {
  return (
    <section
      aria-labelledby="titulo"
      className="mx-auto flex min-h-[min(calc(100svh-4.5rem),52rem)] max-w-7xl flex-col gap-10 px-5 pb-14 pt-[18svh] md:px-10 md:pt-[16svh]"
    >
      <h1 id="titulo" className="frase max-w-[17.5em] font-display font-bold text-balance">
        <span className="block">
          Oi, eu sou o <span className="whitespace-nowrap text-accent">{profile.shortName}</span>.
        </span>{" "}
        Faço{" "}
        <span className="whitespace-nowrap">
          <Janela capa="/capas/agendai.webp" site="https://agendai-br.vercel.app" nome="Agendaí" foco="99% 11%" zoom={2.2} atraso={0.15} /> sites,
        </span>{" "}
        <span className="whitespace-nowrap">
          <Janela capa="/capas/dex-lab.webp" site="https://dex-lab.vercel.app" nome="Dex Lab" foco="86% 44%" zoom={2} atraso={0.3} /> ferramentas
        </span>{" "}
        <span className="whitespace-nowrap">
          e <Janela capa="/capas/ruins-of-aether.webp" site="https://ruins-of-aether-opal.vercel.app" nome="Ruins of Aether" foco="50% 24%" zoom={1.7} atraso={0.45} /> jogos.
        </span>
      </h1>
      <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
        <p className="max-w-xl text-lg leading-relaxed text-muted md:text-xl">
          {profile.tagline} Moro em {profile.location}, e estou disponível para oportunidades.
        </p>
        <div className="flex flex-wrap gap-3">
          <a href="#projetos" className="btn btn-cheio">
            Ver projetos <ArrowDown aria-hidden="true" />
          </a>
          <a href="#contato" className="btn btn-leve">
            Vamos conversar
          </a>
        </div>
      </div>
    </section>
  );
}
