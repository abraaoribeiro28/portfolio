import { SectionMotion } from "@/components/ui/section-motion";
import { CaseHeading } from "@/components/ui/case-study/case-heading";
import { Notes } from "@/components/ui/case-study/notes";
import { CASE_PARTS } from "@/components/ui/case-study/parts";

const steps = [
  {
    title: "Entrada pelo Google",
    text: "O Socialite, pacote do Laravel, cuida do login. O Google devolve duas chaves: a de acesso, que dura uma hora, e a de renovação.",
  },
  {
    title: "Guardada com criptografia",
    text: "A de renovação, que mantém a conta conectada, fica criptografada no banco. Só o próprio app consegue ler.",
  },
  {
    title: "Pronta para uso",
    text: "A chave de acesso fica à mão por 55 minutos. Nesse tempo, nenhuma tela precisa pedir outra.",
  },
  {
    title: "Renovada sozinha",
    text: "Passado o prazo, o primeiro pedido usa a chave de renovação e segue em frente. Ninguém entra de novo.",
  },
] as const;

const notes = [
  {
    title: "O que dava errado",
    text: "A primeira versão guardava a chave sem a validade. O pacote do Google a tratava como vencida e buscava outra a cada chamada.",
  },
  {
    title: "Como ficou",
    text: "A validade virou o prazo do cache: enquanto a chave está lá, ela vale. Uma regra só, em um lugar só.",
  },
  {
    title: "Se uma conta falhar",
    text: "O erro é registrado com o nome da conta, e o painel continua com as outras.",
  },
] as const;

export function TokenStory() {
  return (
    <SectionMotion
      id="acesso"
      labelledBy="token-title"
      reveal={CASE_PARTS}
      className="relative isolate mx-3 overflow-clip rounded-panel bg-coal px-5 py-12 text-white sm:px-8 lg:px-9 lg:py-20"
    >
      <div
        aria-hidden="true"
        data-depth="-24"
        className="absolute -top-32 -right-24 -z-10 size-96 rounded-full border-[5rem] border-white/6"
      />
      <CaseHeading
        id="token-title"
        badge="Acesso ao Google"
        title="Entrar uma vez e continuar conectado"
        onPanel
      >
        O Google troca a chave de acesso a cada hora. Com várias contas, pedir
        login toda vez seria inviável, então criei uma estratégia para o painel
        renovar cada uma sem ninguém perceber.
      </CaseHeading>
      <TokenClock />
      <ol className="mt-10 grid gap-x-8 gap-y-7 sm:grid-cols-2 lg:mt-14 lg:grid-cols-4">
        {steps.map(({ title, text }, index) => (
          <li key={title} data-case="part">
            <span
              aria-hidden="true"
              className="grid size-11 place-items-center rounded-full bg-white text-lg font-medium text-accent"
            >
              {index + 1}
            </span>
            <h3 className="mt-4 text-xl leading-tight font-medium tracking-[-0.02em]">
              {title}
            </h3>
            <p className="mt-2 leading-snug text-pretty text-white/85">{text}</p>
          </li>
        ))}
      </ol>
      <Notes notes={notes} tone="onPanel" className="mt-10 lg:mt-14 lg:grid-cols-3" />
    </SectionMotion>
  );
}

/** One hour of the access key, to scale, and the start of the next one. */
function TokenClock() {
  return (
    <figure data-case="part" className="mt-10 rounded-panel bg-surface p-5 text-ink lg:mt-14 lg:p-8">
      <figcaption className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1">
        <span className="text-xl font-medium tracking-[-0.02em] lg:text-2xl">
          Uma hora de chave
        </span>
        <span className="text-ink-muted">5 minutos de folga antes de vencer</span>
      </figcaption>
      <div aria-hidden="true" className="mt-6">
        {/* 60 minutes in 80% of the width; the renewed key takes the rest. */}
        <div className="flex h-14 gap-1 text-sm font-medium lg:h-20 lg:text-lg">
          <span className="relative flex w-[73.3%] items-center overflow-clip rounded-l-2xl rounded-r-md bg-accent px-4 text-white lg:px-6">
            Em uso
          </span>
          <span className="w-[6.7%] rounded-md bg-[repeating-linear-gradient(45deg,var(--color-amber)_0_4px,transparent_4px_8px)] ring-1 ring-amber ring-inset" />
          <span className="flex flex-1 items-center justify-center rounded-l-md rounded-r-2xl bg-ink text-xs text-white min-[22.5rem]:text-sm lg:text-lg">
            Nova
          </span>
        </div>
        <div className="relative mt-2 h-5 text-xs text-ink-muted tabular-nums lg:text-sm">
          <span className="absolute left-0">0 min</span>
          <span className="absolute left-[73.3%] -translate-x-full pr-1">55 min</span>
          <span className="absolute left-[80.5%]">60 min</span>
        </div>
      </div>
    </figure>
  );
}
