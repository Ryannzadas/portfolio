import { profile, socials } from "@/content/dados";
import { ContactForm } from "@/components/contact/contact-form";
import { CopyEmail } from "@/components/contact/copy-email";

export function Contact() {
  return (
    <section id="contato" aria-labelledby="contato-titulo" className="mx-auto max-w-7xl px-3 py-16 md:px-10 md:py-24">
      <div className="no-roxo grid gap-10 rounded-[2rem] p-4 pt-10 md:rounded-[2.5rem] md:p-10 lg:grid-cols-2 lg:gap-14 lg:p-14">
        <div className="px-3 md:px-0">
          <h2 id="contato-titulo" className="font-display text-5xl font-bold leading-[1.02] tracking-tight md:text-7xl">
            Vamos criar algo juntos?
          </h2>
          <p className="mt-6 max-w-md text-lg leading-relaxed">
            Tem uma vaga, um projeto ou só quer trocar uma ideia sobre web, jogos ou segurança? Me manda uma mensagem.
          </p>
          <CopyEmail email={profile.email} />
          <ul className="mt-6 flex gap-6">
            {socials
              .filter((s) => s.icon !== "mail")
              .map((s) => (
                <li key={s.label}>
                  <a
                    href={s.href}
                    target="_blank"
                    rel="noreferrer"
                    className="flex min-h-11 items-center font-semibold underline decoration-white/40 decoration-2 underline-offset-4 hover:decoration-white"
                  >
                    {s.label}
                  </a>
                </li>
              ))}
          </ul>
        </div>
        <ContactForm />
      </div>
    </section>
  );
}
