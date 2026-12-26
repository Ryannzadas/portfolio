import { cacheLife } from "next/cache";
import { profile, socials } from "@/content/dados";

/** Ano atual em cache (renova diariamente), exigência do modelo Cache Components. */
async function CurrentYear() {
  "use cache";
  cacheLife("days");
  return <>{new Date().getFullYear()}</>;
}

export function Footer() {
  return (
    <footer className="mx-auto flex max-w-7xl flex-col gap-6 px-5 pb-10 pt-12 text-muted md:flex-row md:items-center md:justify-between md:px-10">
      <p>
        © <CurrentYear /> {profile.name}
      </p>
      <ul className="flex flex-wrap gap-x-6">
        {socials.map((s) => (
          <li key={s.label}>
            <a
              href={s.href}
              target={s.icon === "mail" ? undefined : "_blank"}
              rel="noreferrer"
              className="flex min-h-11 items-center font-semibold hover:text-fg"
            >
              {s.label}
            </a>
          </li>
        ))}
      </ul>
      <a href="https://hydra-labs-studio.vercel.app" target="_blank" rel="noreferrer" className="w-fit rounded-full">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/hydra-labs-selo-claro.svg" alt="Desenvolvido por Hydra Labs" width={196} height={28} className="dark:hidden" />
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/hydra-labs-selo-escuro.svg" alt="Desenvolvido por Hydra Labs" width={196} height={28} className="hidden dark:block" />
      </a>
    </footer>
  );
}
