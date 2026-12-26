"use client";

import { useState } from "react";
import { Check, Copy } from "lucide-react";

/** E-mail clicável + botão de copiar para a área de transferência. */
export function CopyEmail({ email }: { email: string }) {
  const [copiado, setCopiado] = useState(false);

  const copiar = async () => {
    try {
      await navigator.clipboard.writeText(email);
      setCopiado(true);
      window.setTimeout(() => setCopiado(false), 2000);
    } catch {
      window.location.assign(`mailto:${email}`);
    }
  };

  return (
    <div className="mt-8 flex flex-wrap items-center gap-3">
      <a href={`mailto:${email}`} className="font-display text-xl font-semibold sm:text-2xl">
        {email}
      </a>
      <button type="button" onClick={copiar} className="btn bg-[#fffdf0] text-[#17121f]">
        {copiado ? <Check aria-hidden="true" /> : <Copy aria-hidden="true" />}
        {copiado ? "Copiado!" : "Copiar"}
      </button>
      <span className="sr-only" aria-live="polite">
        {copiado ? "E-mail copiado para a área de transferência" : ""}
      </span>
    </div>
  );
}
