"use client";

import dynamic from "next/dynamic";
import * as Dialog from "@radix-ui/react-dialog";
import { ArrowUpRight, X } from "lucide-react";
import type { Project } from "@/lib/github";
import { GithubIcon } from "@/components/ui/icons";

const ReadmeContent = dynamic(() => import("./readme-content"), {
  loading: () => (
    <div className="space-y-3" aria-label="Carregando README">
      {[100, 92, 96, 60, 88].map((w) => (
        <div key={w} className="esqueleto h-4" style={{ width: `${w}%` }} />
      ))}
    </div>
  ),
});

type Props = { project: Project; open: boolean; onOpenChange: (open: boolean) => void };

/** Detalhes e README do projeto. O Radix cuida do foco preso, do Esc e do aria-modal. */
export function ProjectModal({ project, open, onOpenChange }: Props) {
  return (
    <Dialog.Root open={open} onOpenChange={onOpenChange}>
      <Dialog.Portal>
        <Dialog.Overlay className="veu fixed inset-0 z-[80] bg-black/60" />
        <Dialog.Content className="gaveta fixed inset-x-0 bottom-0 top-[5vh] z-[85] mx-auto flex max-w-4xl flex-col overflow-hidden rounded-t-[2rem] bg-bg md:inset-x-4 md:bottom-[5vh] md:rounded-[2rem]">
          <div className="flex items-start justify-between gap-4 px-6 pt-6 md:px-10 md:pt-8">
            <Dialog.Title className="font-display text-3xl font-bold tracking-tight md:text-4xl">{project.title}</Dialog.Title>
            <Dialog.Close aria-label="Fechar" className="grid size-11 shrink-0 place-items-center rounded-full bg-surface-2">
              <X className="size-5" aria-hidden="true" />
            </Dialog.Close>
          </div>
          <div className="flex-1 overflow-y-auto overscroll-contain px-6 pb-10 pt-3 [scrollbar-width:thin] md:px-10" tabIndex={0}>
            <Dialog.Description className="max-w-2xl text-lg text-muted">{project.description}</Dialog.Description>
            {project.languages.length > 0 && <p className="mt-3 font-semibold">{project.languages.slice(0, 5).join(", ")}</p>}
            <div className="mt-6 flex flex-wrap gap-2.5">
              {project.homepage && (
                <a href={project.homepage} target="_blank" rel="noreferrer" className="btn btn-cheio">
                  Abrir site <ArrowUpRight aria-hidden="true" />
                </a>
              )}
              <a href={project.url} target="_blank" rel="noreferrer" className="btn btn-leve">
                <GithubIcon /> Ver código
              </a>
            </div>
            <div className="mt-8 border-t border-line pt-8">
              {project.readme ? (
                <ReadmeContent project={project} />
              ) : (
                <p className="text-muted">
                  O README não carregou aqui.{" "}
                  <a href={`${project.url}#readme`} target="_blank" rel="noreferrer" className="link">
                    Leia direto no GitHub
                  </a>
                  .
                </p>
              )}
            </div>
          </div>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
