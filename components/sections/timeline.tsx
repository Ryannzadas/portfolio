import { ArrowUpRight, ChevronDown } from "lucide-react";
import { certificates, timeline, type Certificate } from "@/content/dados";
import { formatMonthYear } from "@/lib/utils";

const NO_TOPO = 4;

function Certificado({ c }: { c: Certificate }) {
  return (
    <li>
      <a
        href={c.file}
        target="_blank"
        rel="noreferrer"
        className="flex h-full items-start justify-between gap-4 rounded-3xl bg-surface p-5 transition-colors hover:bg-surface-2"
      >
        <span>
          <span className="block font-semibold leading-snug">{c.title}</span>
          <span className="mt-1 block text-muted">
            {c.issuer}, {formatMonthYear(c.date)}
            {c.hours ? `, ${c.hours}h` : ""}
          </span>
        </span>
        <ArrowUpRight className="mt-0.5 size-5 shrink-0 text-accent" aria-hidden="true" />
        <span className="sr-only">(abre o PDF)</span>
      </a>
    </li>
  );
}

export function Timeline() {
  // Os de maior carga horária ficam à vista; o resto, em ordem de data, abre no botão.
  const maiores = [...certificates].sort((a, b) => (b.hours ?? 0) - (a.hours ?? 0)).slice(0, NO_TOPO);
  const outros = certificates.filter((c) => !maiores.includes(c)).sort((a, b) => b.date.localeCompare(a.date));
  const horas = certificates.reduce((soma, c) => soma + (c.hours ?? 0), 0);

  return (
    <section id="trajetoria" aria-labelledby="trajetoria-titulo" className="mx-auto max-w-7xl px-5 py-16 md:px-10 md:py-24">
      <h2 id="trajetoria-titulo" className="font-display text-4xl font-bold tracking-tight md:text-6xl">
        Trajetória
      </h2>
      <ol className="mt-10 grid gap-10 md:grid-cols-2 md:gap-16">
        {timeline.map((item) => (
          <li key={item.title}>
            <p className="font-semibold text-accent">{item.period}</p>
            <h3 className="mt-2 font-display text-2xl font-bold leading-tight md:text-3xl">{item.title}</h3>
            <p className="mt-1 font-semibold">{item.place}</p>
            <p className="mt-3 max-w-[52ch] text-lg leading-relaxed text-muted">{item.description}</p>
          </li>
        ))}
      </ol>

      <h3 className="mt-16 font-display text-2xl font-bold md:text-3xl">Certificados</h3>
      <p className="mt-2 text-lg text-muted">
        {certificates.length} cursos, {horas} horas somadas. Cada um abre o PDF original.
      </p>
      <ul className="mt-6 grid gap-3 md:grid-cols-2">
        {maiores.map((c) => (
          <Certificado key={c.file} c={c} />
        ))}
      </ul>
      <details className="mt-3">
        <summary className="btn btn-leve">
          Os outros {outros.length} certificados <ChevronDown className="seta" aria-hidden="true" />
        </summary>
        <ul className="mt-3 grid gap-3 md:grid-cols-2">
          {outros.map((c) => (
            <Certificado key={c.file} c={c} />
          ))}
        </ul>
      </details>
    </section>
  );
}
