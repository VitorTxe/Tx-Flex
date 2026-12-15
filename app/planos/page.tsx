"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { PricingSection } from "@/frontend/components/pricing";

export default function PlanosPage(): React.JSX.Element {
  return (
    <main className="min-h-screen bg-background text-foreground">
      <header className="border-b border-border bg-card/40 backdrop-blur-md">
        <div className="mx-auto flex max-w-360 items-center justify-between px-5 py-4 sm:px-9 lg:px-14">
          <Link href="/" className="flex items-center gap-2.5">
            <Image src="/logo-symbol.svg?v=4" alt="Tx Flex" width={32} height={32} priority />
            <span className="text-xs font-black tracking-tight text-foreground">
              Tx <span className="text-primary">Flex</span>
            </span>
          </Link>
          <Link
            href="/"
            className="inline-flex items-center gap-2 rounded-xl border border-border px-3.5 py-2 text-xs font-bold text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
          >
            <ArrowLeft className="size-3.5" /> Voltar ao início
          </Link>
        </div>
      </header>

      <PricingSection />

      <footer className="border-t border-border py-8 text-center text-xs text-muted-foreground">
        <p>© {new Date().getFullYear()} Tx Flex · Todos os direitos reservados.</p>
      </footer>
    </main>
  );
}
