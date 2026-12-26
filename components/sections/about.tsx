import Image from "next/image";
import { profile, skillGroups } from "@/content/dados";

export function About() {
  const [abertura, ...resto] = profile.about;
  return (
    <section id="sobre" aria-labelledby="sobre-titulo" className="mx-auto max-w-7xl px-5 py-16 md:px-10 md:py-24">
      <h2 id="sobre-titulo" className="font-display text-4xl font-bold tracking-tight md:text-6xl">
        Sobre mim
      </h2>
      <div className="mt-10 grid gap-12 lg:grid-cols-12 lg:gap-16">
        <div className="lg:col-span-7">
          {profile.photo && (
            <Image
              src={profile.photo}
              alt={`Foto de ${profile.shortName}`}
              width={640}
              height={640}
              className="mb-8 size-40 rounded-[2rem] object-cover md:size-52"
            />
          )}
          <p className="font-display text-2xl font-semibold leading-snug md:text-3xl">{abertura}</p>
          {resto.map((p) => (
            <p key={p} className="mt-5 max-w-[60ch] text-lg leading-relaxed text-muted">
              {p}
            </p>
          ))}
        </div>
        <dl className="space-y-6 lg:col-span-5">
          {skillGroups.map((grupo) => (
            <div key={grupo.title}>
              <dt className="font-display text-lg font-bold">{grupo.title}</dt>
              <dd className="mt-1 text-lg leading-relaxed text-muted">{grupo.items.join(", ")}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
