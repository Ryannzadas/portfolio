import Image from "next/image";
import Link from "next/link";
import { Suspense } from "react";
import { ArrowRight, ArrowUpRight, Check } from "lucide-react";
import { destaques, type Destaque } from "@/content/dados";
import { getPortfolioProjects } from "@/lib/github";
import { ReadmeButton } from "@/components/projects/readme-button";
import { cn } from "@/lib/utils";

/** O card não depende do GitHub; só o botão do README espera por ele. */
async function Readme({ slug }: { slug: string }) {
  const project = (await getPortfolioProjects()).find((p) => p.slug === slug);
  return project ? <ReadmeButton project={project} className="btn btn-leve" /> : null;
}

function Painel({ projeto, invertido }: { projeto: Destaque; invertido: boolean }) {
  return (
    <article
      className="painel grid items-center gap-8 overflow-hidden rounded-[2rem] p-6 md:p-10 lg:grid-cols-12 lg:gap-12 lg:p-14"
      style={{ background: projeto.fundo }}
      data-claro={projeto.claro ? "" : undefined}
    >
      <div className={cn("lg:col-span-5", invertido && "lg:order-2")}>
        <h3 className="font-display text-4xl font-bold tracking-tight md:text-5xl">{projeto.titulo}</h3>
        <p className="mt-4 text-lg leading-relaxed text-muted">{projeto.resumo}</p>
        <ul className="mt-6 space-y-3">
          {projeto.feitos.map((feito) => (
            <li key={feito} className="flex gap-3">
              <Check className="mt-1 size-4 shrink-0" strokeWidth={3} aria-hidden="true" />
              {feito}
            </li>
          ))}
        </ul>
        <div className="mt-8 flex flex-wrap gap-2.5">
          <a href={projeto.site} target="_blank" rel="noreferrer" className="btn btn-cheio">
            Abrir site<span className="sr-only"> do {projeto.titulo}</span> <ArrowUpRight aria-hidden="true" />
          </a>
          <Suspense fallback={null}>
            <Readme slug={projeto.slug} />
          </Suspense>
        </div>
      </div>
      <div className={cn("capa-moldura overflow-hidden rounded-2xl lg:col-span-7", invertido && "lg:order-1")}>
        <Image
          src={projeto.capa}
          alt={`Tela inicial do ${projeto.titulo}`}
          width={1280}
          height={800}
          sizes="(min-width: 1024px) 640px, 90vw"
          className="h-auto w-full"
        />
      </div>
    </article>
  );
}

export function Projects() {
  return (
    <section id="projetos" aria-labelledby="projetos-titulo" className="mx-auto max-w-7xl px-3 py-16 md:px-10 md:py-24">
      <div className="mb-10 flex flex-wrap items-end justify-between gap-5 px-2 md:mb-14 md:px-0">
        <h2 id="projetos-titulo" className="font-display text-4xl font-bold tracking-tight md:text-6xl">
          O que eu já fiz
        </h2>
        <Link href="/projetos" className="btn btn-leve">
          Ver todos os projetos <ArrowRight aria-hidden="true" />
        </Link>
      </div>
      <div className="space-y-5 md:space-y-7">
        {destaques.map((projeto, i) => (
          <Painel key={projeto.slug} projeto={projeto} invertido={i % 2 === 1} />
        ))}
      </div>
      <a
        href="https://hydra-labs-studio.vercel.app"
        target="_blank"
        rel="noreferrer"
        className="mt-7 flex items-center gap-5 rounded-[2rem] bg-surface-2 p-6 transition-colors hover:bg-line md:gap-7 md:px-10"
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/hydra-labs-mascote.svg" alt="" width={72} height={72} className="size-14 shrink-0 md:size-18" />
        <span className="flex-1">
          <span className="block font-display text-2xl font-bold">Hydra Labs</span>
          <span className="mt-1 block text-muted">Meu estúdio pessoal, a casa onde esses projetos moram.</span>
        </span>
        <ArrowUpRight className="size-6 shrink-0" aria-hidden="true" />
      </a>
    </section>
  );
}
