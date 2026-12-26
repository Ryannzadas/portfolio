import type { Metadata } from "next";
import { getPortfolioProjects } from "@/lib/github";
import { ProjectArchive } from "@/components/projects/project-archive";

export const metadata: Metadata = {
  title: "Projetos",
  description: "Todos os projetos pessoais de João Ryan, carregados direto do GitHub.",
  alternates: { canonical: "/projetos" },
};

export default async function ProjectsPage() {
  return (
    <section className="mx-auto max-w-7xl px-5 py-14 md:px-10 md:py-20">
      <h1 className="font-display text-5xl font-bold tracking-tight md:text-7xl">Todos os projetos</h1>
      <p className="mb-10 mt-5 max-w-xl text-lg text-muted">
        Direto do meu GitHub. Abra o site ou veja como cada um foi feito.
      </p>
      <ProjectArchive projects={await getPortfolioProjects()} />
    </section>
  );
}
