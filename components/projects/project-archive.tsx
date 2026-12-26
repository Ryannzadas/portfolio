"use client";

import Image from "next/image";
import { useState } from "react";
import type { Project } from "@/lib/github";
import { cn } from "@/lib/utils";
import { ReadmeButton } from "./readme-button";

const TODOS = "Todos";

/** Todos os projetos, com filtro pela linguagem principal. */
export function ProjectArchive({ projects }: { projects: Project[] }) {
  const [filtro, setFiltro] = useState(TODOS);
  const linguagens = [...new Set(projects.map((p) => p.language).filter((l) => l !== null))];
  const quantos = (l: string) => (l === TODOS ? projects.length : projects.filter((p) => p.language === l).length);
  const visiveis = filtro === TODOS ? projects : projects.filter((p) => p.language === filtro);

  return (
    <>
      <div className="flex flex-wrap gap-2" role="group" aria-label="Filtrar por linguagem">
        {[TODOS, ...linguagens].map((l) => (
          <button
            key={l}
            type="button"
            aria-pressed={filtro === l}
            onClick={() => setFiltro(l)}
            className={cn("btn", filtro === l ? "btn-cheio" : "btn-leve")}
          >
            {l} <span className="opacity-75">{quantos(l)}</span>
          </button>
        ))}
      </div>
      <ul className="mt-8 grid gap-x-6 gap-y-10 md:grid-cols-2">
        {visiveis.map((p) => (
          <li key={p.id} className="flex flex-col">
            <div className="relative aspect-[16/10] overflow-hidden rounded-[1.5rem] bg-surface-2">
              {p.image ? (
                <Image src={p.image} alt={`Tela do ${p.title}`} fill sizes="(min-width: 768px) 600px, 92vw" className="object-cover object-top" />
              ) : (
                <span aria-hidden="true" className="grid h-full place-items-center px-6 text-center font-display text-3xl font-bold text-accent md:text-4xl">
                  {p.title}
                </span>
              )}
            </div>
            <h2 className="mt-5 font-display text-2xl font-bold md:text-3xl">{p.title}</h2>
            <p className="mt-2 max-w-[60ch] text-muted">{p.description}</p>
            <div className="mt-5 flex flex-wrap gap-2.5">
              {p.homepage && (
                <a href={p.homepage} target="_blank" rel="noreferrer" className="btn btn-cheio">
                  Abrir site<span className="sr-only"> do {p.title}</span>
                </a>
              )}
              <ReadmeButton project={p} className="btn btn-leve" />
            </div>
          </li>
        ))}
      </ul>
    </>
  );
}
