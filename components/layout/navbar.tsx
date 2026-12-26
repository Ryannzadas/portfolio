"use client";

import { useState } from "react";
import Link from "next/link";
import * as Dialog from "@radix-ui/react-dialog";
import { Menu, X } from "lucide-react";
import { navLinks, profile, socials } from "@/content/dados";
import { ThemeToggle } from "./theme-toggle";

export function Navbar() {
  const [aberto, setAberto] = useState(false);

  return (
    <header className="sticky top-0 z-50 bg-bg/90 backdrop-blur-md">
      <nav
        aria-label="Principal"
        className="mx-auto flex h-18 max-w-7xl items-center justify-between gap-4 px-5 md:px-10"
      >
        <Link href="/" className="rounded-lg font-display text-xl font-bold tracking-tight">
          {profile.shortName}
        </Link>

        <div className="flex items-center gap-1">
          <ul className="hidden items-center md:flex">
            {navLinks.map((link) => (
              <li key={link.id}>
                <Link
                  href={`/#${link.id}`}
                  className="flex min-h-11 items-center rounded-full px-4 font-semibold text-muted transition-colors hover:bg-surface-2 hover:text-fg"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
          <ThemeToggle className="ml-1" />

          <Dialog.Root open={aberto} onOpenChange={setAberto}>
            <Dialog.Trigger
              aria-label="Abrir menu"
              className="ml-1 grid size-11 place-items-center rounded-full bg-surface-2 md:hidden"
            >
              <Menu className="size-5" aria-hidden="true" />
            </Dialog.Trigger>
            <Dialog.Portal>
              <Dialog.Content
                aria-describedby={undefined}
                className="gaveta fixed inset-0 z-[70] flex flex-col overflow-y-auto bg-bg px-5 pb-8"
              >
                <div className="flex h-18 shrink-0 items-center justify-between">
                  <Dialog.Title className="font-display text-xl font-bold">Menu</Dialog.Title>
                  <Dialog.Close aria-label="Fechar menu" className="grid size-11 place-items-center rounded-full bg-surface-2">
                    <X className="size-5" aria-hidden="true" />
                  </Dialog.Close>
                </div>
                <ul className="my-auto py-8">
                  {navLinks.map((link) => (
                    <li key={link.id}>
                      <Link
                        href={`/#${link.id}`}
                        onClick={() => setAberto(false)}
                        className="block py-2.5 font-display text-5xl font-bold tracking-tight"
                      >
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
                <div className="flex flex-wrap gap-x-6">
                  {socials.map((s) => (
                    <a
                      key={s.label}
                      href={s.href}
                      target={s.icon === "mail" ? undefined : "_blank"}
                      rel="noreferrer"
                      className="link flex min-h-11 items-center"
                    >
                      {s.label}
                    </a>
                  ))}
                </div>
              </Dialog.Content>
            </Dialog.Portal>
          </Dialog.Root>
        </div>
      </nav>
    </header>
  );
}
