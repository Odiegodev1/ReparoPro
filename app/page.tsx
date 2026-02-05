"use client";

import { signIn } from "next-auth/react";
import {
  ArrowRightIcon,
  Cog,
  CheckCircle2,
  Sparkles,
  ShieldCheck,
} from "lucide-react";
import { RainbowButton } from "@/components/ui/rainbow-button";
import { DotPattern } from "@/components/ui/dot-pattern";
import { cn } from "@/lib/utils";
import { AnimatedShinyText } from "@/components/ui/animated-shiny-text";
import { Highlighter } from "@/components/ui/highlighter";

export default function Home() {
  async function handleLogin() {
    await signIn("github", { redirectTo: "/dashboard" });
  }

  return (
    <div className="flex min-h-screen flex-col bg-white dark:bg-black">
      {/* HEADER */}
      <header className="sticky top-0 z-50 h-20 border-b bg-white/80 dark:bg-black/80 backdrop-blur-md px-6">
        <div className="max-w-7xl mx-auto h-full flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="size-10 rounded-lg bg-gradient-to-br from-orange-400 to-orange-600 flex items-center justify-center">
              <Cog className="text-white size-5" />
            </div>
            <h1 className="font-bold text-xl">Reparo Pro</h1>
          </div>

          <nav className="hidden md:flex items-center gap-8 text-sm">
            <span>Como funciona</span>
            <span>Benefícios</span>
            <span>Ajuda</span>
            <RainbowButton variant="outline" onClick={handleLogin}>
              Login
            </RainbowButton>
          </nav>
        </div>
      </header>

      {/* HERO */}
      <main className="relative flex flex-col items-center justify-center px-6 py-32 overflow-hidden">
        <DotPattern
          className={cn(
            "absolute inset-0 opacity-40",
            "[mask-image:radial-gradient(1000px_circle_at_center,white,transparent)]"
          )}
        />

        <div className="relative z-10 max-w-5xl text-center flex flex-col gap-10">
          <div className="inline-flex mx-auto rounded-full border px-4 py-1 bg-zinc-50 dark:bg-zinc-900">
            <AnimatedShinyText className="flex items-center gap-2 text-sm">
              <Sparkles className="size-4 text-orange-500" />
              Gestão de reparos simplificada
              <ArrowRightIcon className="size-3" />
            </AnimatedShinyText>
          </div>

          <h1 className="text-5xl md:text-7xl font-extrabold bg-gradient-to-b from-zinc-900 to-zinc-600 dark:from-white dark:to-zinc-400 bg-clip-text text-transparent">
            Transforme sua assistência em um serviço profissional
          </h1>

          <p className="max-w-2xl mx-auto text-lg text-zinc-600 dark:text-zinc-400">
            Organize seus reparos com{" "}
            <Highlighter action="underline" color="#FF9800">
              status claros
            </Highlighter>
            , atualizações em tempo real e clientes sempre informados — sem
            ligações, sem mensagens repetidas e sem ruído no atendimento.
          </p>

          <div className="max-w-md mx-auto">
            <RainbowButton
              onClick={handleLogin}
              className="w-full h-14 text-base font-semibold"
            >
              Usar na minha assistência
            </RainbowButton>
            <p className="mt-3 text-xs text-zinc-500">
              Grátis para começar • Sem cartão de crédito
            </p>
          </div>
        </div>
      </main>

      {/* BENEFÍCIOS */}
      <section className="px-6 py-28 bg-zinc-50 dark:bg-zinc-950/50">
        <div className="max-w-6xl mx-auto text-center mb-16">
          <h2 className="text-4xl font-bold mb-4">
            Por que escolher o Reparo Pro?
          </h2>
          <p className="text-zinc-600 dark:text-zinc-400 max-w-2xl mx-auto">
            Tudo o que uma assistência moderna precisa para atender melhor.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {[
            "Menos interrupções no atendimento",
            "Clientes mais confiantes",
            "Organização total dos reparos",
          ].map((text) => (
            <div
              key={text}
              className="border rounded-2xl p-8 bg-white dark:bg-zinc-900/50"
            >
              <CheckCircle2 className="text-orange-500 mb-4" />
              <p className="text-zinc-700 dark:text-zinc-300">{text}</p>
            </div>
          ))}
        </div>
      </section>

      {/* COMO FUNCIONA */}
      <section className="px-6 py-28">
        <div className="max-w-6xl mx-auto text-center mb-16">
          <h2 className="text-4xl font-bold mb-4">
            Simples para você. Claro para o cliente.
          </h2>
          <p className="text-zinc-600 dark:text-zinc-400">
            Um fluxo pensado para o dia a dia real da assistência técnica.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {[
            ["01", "Crie o reparo", "Cadastre o serviço em segundos"],
            ["02", "Atualize o status", "Cada etapa fica visível"],
            ["03", "Cliente acompanha", "Sem login, sem perguntas"],
          ].map(([n, t, d]) => (
            <div
              key={n}
              className="border rounded-2xl p-8 bg-white dark:bg-zinc-900/50"
            >
              <span className="text-orange-500 font-bold text-xl">{n}</span>
              <h3 className="mt-4 font-bold">{t}</h3>
              <p className="mt-2 text-zinc-600 dark:text-zinc-400">{d}</p>
            </div>
          ))}
        </div>
      </section>

      {/* AVALIAÇÕES */}
      <section className="px-6 py-28 bg-zinc-50 dark:bg-zinc-950/50">
        <div className="max-w-6xl mx-auto text-center mb-16">
          <h2 className="text-4xl font-bold mb-4">
            Assistências que confiam no Reparo Pro
          </h2>
        </div>

        <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {[
            "Reduzi 80% das mensagens de status",
            "Meus clientes confiam muito mais",
            "Hoje meu atendimento é outro nível",
          ].map((text, i) => (
            <div
              key={i}
              className="border rounded-2xl p-8 bg-white dark:bg-zinc-900/50"
            >
              <div className="flex gap-1 mb-4">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Sparkles key={i} className="text-orange-500 size-4" />
                ))}
              </div>
              <p className="text-zinc-700 dark:text-zinc-300">“{text}”</p>
            </div>
          ))}
        </div>
      </section>

      {/* SEGURANÇA */}
      <section className="px-6 py-28">
        <div className="max-w-4xl mx-auto text-center">
          <ShieldCheck className="mx-auto text-orange-500 size-10 mb-4" />
          <h2 className="text-4xl font-bold mb-4">Segurança e confiança</h2>
          <p className="text-zinc-600 dark:text-zinc-400">
            Dados protegidos, acesso seguro e nenhuma exposição indevida.
          </p>
        </div>
      </section>

      {/* FAQ */}
      <section className="px-6 py-28 border-t">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-4xl font-bold text-center mb-12">
            Perguntas frequentes
          </h2>

          {[
            ["O cliente precisa criar conta?", "Não, o acesso é sem login."],
            ["Funciona no celular?", "Sim, totalmente responsivo."],
            ["É grátis para começar?", "Sim, sem cartão de crédito."],
          ].map(([q, a]) => (
            <div
              key={q}
              className="border rounded-xl p-6 mb-4 bg-white dark:bg-zinc-900/50"
            >
              <p className="font-semibold mb-2">{q}</p>
              <p className="text-zinc-600 dark:text-zinc-400">{a}</p>
            </div>
          ))}
        </div>
      </section>

      {/* CTA FINAL */}
      <section className="px-6 py-32 text-center">
        <h2 className="text-4xl md:text-5xl font-bold mb-6">
          Leve sua assistência para o próximo nível
        </h2>
        <p className="text-zinc-600 dark:text-zinc-400 mb-10">
          Atendimento profissional, organizado e transparente.
        </p>

        <div className="max-w-md mx-auto">
          <RainbowButton
            onClick={handleLogin}
            className="w-full h-14 text-base font-semibold"
          >
            Começar agora
          </RainbowButton>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="border-t px-6 py-12 text-center text-sm text-zinc-500">
        © 2024 Reparo Pro. Todos os direitos reservados.
      </footer>
    </div>
  );
}
