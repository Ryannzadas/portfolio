import Link from "next/link";

export default function NotFound() {
  return (
    <section className="mx-auto flex min-h-[70svh] max-w-7xl flex-col items-start justify-center px-5 md:px-10">
      <h1 className="font-display text-5xl font-bold tracking-tight md:text-7xl">Essa página não existe</h1>
      <p className="mt-5 max-w-md text-lg text-muted">Ela pode ter mudado de endereço. O resto continua no lugar.</p>
      <Link href="/" className="btn btn-cheio mt-8">
        Voltar ao início
      </Link>
    </section>
  );
}
