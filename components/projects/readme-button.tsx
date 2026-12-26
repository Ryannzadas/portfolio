"use client";

import { useState } from "react";
import dynamic from "next/dynamic";
import type { Project } from "@/lib/github";

// A janela e o leitor de README só são baixados na primeira abertura.
const ProjectModal = dynamic(() => import("./project-modal").then((m) => m.ProjectModal), { ssr: false });

export function ReadmeButton({ project, className, children }: { project: Project; className?: string; children?: React.ReactNode }) {
  const [aberto, setAberto] = useState(false);
  const [usado, setUsado] = useState(false);
  return (
    <>
      <button
        type="button"
        aria-haspopup="dialog"
        className={className}
        onClick={() => {
          setUsado(true);
          setAberto(true);
        }}
      >
        {children ?? (
          <>
            Como foi feito<span className="sr-only"> o {project.title}</span>
          </>
        )}
      </button>
      {usado && <ProjectModal project={project} open={aberto} onOpenChange={setAberto} />}
    </>
  );
}
