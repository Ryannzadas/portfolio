"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { CheckCircle2, Loader2 } from "lucide-react";
import { profile } from "@/content/dados";

type FormValues = {
  name: string;
  email: string;
  message: string;
  /** Honeypot anti-spam: humanos não veem nem preenchem este campo. */
  _gotcha?: string;
};

// Regras de validação (nativas do react-hook-form — sem bibliotecas extras no bundle).
const rules = {
  name: {
    validate: (v = "") => {
      const value = v.trim();
      if (value.length < 2) return "Digite seu nome (mínimo 2 letras).";
      if (value.length > 80) return "Nome muito longo.";
      return true;
    },
  },
  email: {
    validate: (v = "") => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.trim()) || "Digite um e-mail válido.",
  },
  message: {
    validate: (v = "") => {
      const value = v.trim();
      if (value.length < 10) return "Escreva pelo menos 10 caracteres.";
      if (value.length > 2000) return "Máximo de 2000 caracteres.";
      return true;
    },
  },
};
type Status = "idle" | "success" | "error";

const FORMSPREE_ID = process.env.NEXT_PUBLIC_FORMSPREE_ID;

/**
 * Formulário de contato com validação em tempo real (react-hook-form).
 * Envia para o Formspree; sem ID configurado, abre o app de e-mail como fallback.
 */
export function ContactForm() {
  const [status, setStatus] = useState<Status>("idle");
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<FormValues>({ mode: "onTouched" });

  const onSubmit = async (values: FormValues) => {
    if (values._gotcha) return;

    if (!FORMSPREE_ID) {
      const subject = encodeURIComponent(`Contato pelo portfólio: ${values.name}`);
      const body = encodeURIComponent(`${values.message}\n\n${values.name} (${values.email})`);
      window.location.assign(`mailto:${profile.email}?subject=${subject}&body=${body}`);
      return;
    }

    try {
      const res = await fetch(`https://formspree.io/f/${FORMSPREE_ID}`, {
        method: "POST",
        headers: { Accept: "application/json", "Content-Type": "application/json" },
        body: JSON.stringify({ name: values.name.trim(), email: values.email.trim(), message: values.message.trim() }),
      });
      if (!res.ok) throw new Error(String(res.status));
      setStatus("success");
      reset();
    } catch {
      setStatus("error");
    }
  };

  return (
    <div className="cartao rounded-[1.5rem] bg-surface p-6 text-fg md:p-8">
        {status === "success" ? (
          <div
            className="flex min-h-[420px] flex-col items-start justify-center gap-5"
            role="status"
          >
            <CheckCircle2 className="h-12 w-12 text-accent" aria-hidden="true" />
            <p className="font-display text-3xl font-bold">Mensagem enviada!</p>
            <p className="max-w-sm text-muted">Obrigado pelo contato. Vou responder no seu e-mail o quanto antes.</p>
            <button
              type="button"
              onClick={() => setStatus("idle")}
              className="link min-h-11"
            >
              Enviar outra mensagem
            </button>
          </div>
        ) : (
          <form
            onSubmit={handleSubmit(onSubmit)}
            noValidate
            className="space-y-5"
            aria-label="Formulário de contato"
          >
            <Field label="Seu nome" id="name" error={errors.name?.message}>
              <input
                id="name"
                type="text"
                autoComplete="name"
                placeholder="Como posso te chamar?"
                {...register("name", rules.name)}
                aria-invalid={Boolean(errors.name)}
                aria-describedby={errors.name ? "name-error" : undefined}
                className="campo"
              />
            </Field>

            <Field label="Seu e-mail" id="email" error={errors.email?.message}>
              <input
                id="email"
                type="email"
                autoComplete="email"
                inputMode="email"
                placeholder="voce@exemplo.com"
                {...register("email", rules.email)}
                aria-invalid={Boolean(errors.email)}
                aria-describedby={errors.email ? "email-error" : undefined}
                className="campo"
              />
            </Field>

            <Field label="Mensagem" id="message" error={errors.message?.message}>
              <textarea
                id="message"
                rows={5}
                placeholder="Conte um pouco sobre a ideia, vaga ou projeto…"
                {...register("message", rules.message)}
                aria-invalid={Boolean(errors.message)}
                aria-describedby={errors.message ? "message-error" : undefined}
                className="campo resize-none"
              />
            </Field>

            {/* Honeypot */}
            <div className="hidden" aria-hidden="true">
              <label htmlFor="_gotcha">Não preencha</label>
              <input id="_gotcha" type="text" tabIndex={-1} autoComplete="off" {...register("_gotcha")} />
            </div>

            <p role="alert" className="font-semibold text-erro empty:hidden">
              {status === "error" && "Não foi possível enviar agora. Tente de novo ou me chame por e-mail."}
            </p>
            <button type="submit" disabled={isSubmitting} className="btn btn-cheio w-full">
              {isSubmitting ? (
                <>
                  Enviando <Loader2 className="animate-spin" aria-hidden="true" />
                </>
              ) : (
                "Enviar mensagem"
              )}
            </button>
          </form>
        )}
    </div>
  );
}

function Field({
  label,
  id,
  error,
  children,
}: {
  label: string;
  id: string;
  error?: string;
  children: React.ReactNode;
}) {
  return (
    <div>
      <label htmlFor={id} className="mb-2 block font-semibold">
        {label}
      </label>
      {children}
      {error && (
        <p id={`${id}-error`} className="mt-2 font-semibold text-erro">
          {error}
        </p>
      )}
    </div>
  );
}
