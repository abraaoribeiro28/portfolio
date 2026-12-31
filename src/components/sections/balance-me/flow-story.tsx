import { CaseHeading } from "@/components/ui/case-study/case-heading";
import { CASE_PARTS } from "@/components/ui/case-study/parts";
import { SectionMotion } from "@/components/ui/section-motion";
import { batch, type EntryKind } from "./entries";

const steps = [
  {
    title: "Separar",
    text: "Quebra de linha, vírgula e até “e” dividem a mensagem. A vírgula dos centavos fica, e “café e leite 12” continua uma compra só.",
  },
  {
    title: "Filtrar",
    text: "Pedido de resumo é respondido na hora. Texto que tenta dar ordens à IA é descartado. Nenhum dos dois gasta processamento.",
  },
  {
    title: "Definir o tipo",
    text: "O código decide se é receita ou despesa e entrega ao modelo só as categorias que combinam.",
  },
  {
    title: "Perguntar à IA",
    text: "A resposta segue um formato fechado, com a lista das suas categorias e cartões. Inventar um nome fica fora do alcance dela.",
  },
  {
    title: "Conferir e salvar",
    text: "O que voltou é tratado como dado de estranho: valor, data, categoria e cartão são validados antes de ir para o banco.",
  },
] as const;

export function FlowStory() {
  return (
    <SectionMotion
      id="caminho"
      labelledBy="flow-title"
      reveal={CASE_PARTS}
      className="relative isolate mx-3 overflow-clip rounded-panel bg-coal px-5 py-12 text-white sm:px-8 lg:px-9 lg:py-20"
    >
      <div
        aria-hidden="true"
        data-depth="-24"
        className="absolute -top-32 -right-24 -z-10 size-96 rounded-full border-[5rem] border-white/6"
      />
      <CaseHeading
        id="flow-title"
        badge="O caminho da mensagem"
        title="A IA sugere, o código decide"
        onPanel
      >
        Para rodar em um computador comum, o modelo precisa ser pequeno, e modelo
        pequeno se confunde fácil. Em vez de confiar nele para tudo, reduzi a
        pergunta até sobrar só o que ele faz bem.
      </CaseHeading>
      <LanesArt />
      <ol className="mt-10 grid gap-x-8 gap-y-7 sm:grid-cols-2 lg:mt-14 lg:grid-cols-5 lg:gap-x-6">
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
    </SectionMotion>
  );
}

/** The user's categories, and which kinds of entry each one accepts. */
const categories: readonly { name: string; accepts: readonly EntryKind[] }[] = [
  { name: "Alimentação", accepts: ["Despesa"] },
  { name: "Assinaturas", accepts: ["Despesa"] },
  { name: "Educação", accepts: ["Despesa"] },
  { name: "Lazer", accepts: ["Despesa"] },
  { name: "Moradia", accepts: ["Despesa"] },
  { name: "Saúde", accepts: ["Despesa"] },
  { name: "Transporte", accepts: ["Despesa"] },
  { name: "Investimento", accepts: ["Despesa", "Receita"] },
  { name: "Freelance", accepts: ["Receita"] },
  { name: "Salário", accepts: ["Receita"] },
];

/** Each entry of the message, and how few categories reach the model. */
function LanesArt() {
  return (
    <figure data-case="part" className="mt-10 rounded-panel bg-surface p-5 text-ink lg:mt-14 lg:p-8">
      <figcaption className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1">
        <span className="text-xl font-medium tracking-[-0.02em] lg:text-2xl">
          Uma mensagem, três perguntas menores
        </span>
        <span className="text-ink-muted">Cada barra é uma das dez categorias</span>
      </figcaption>
      <ul className="mt-4 divide-y divide-line lg:mt-6">
        {batch.map(({ line, kind, category }) => {
          const offered = categories.filter(({ accepts }) => accepts.includes(kind));

          return (
            <li
              key={line}
              className="grid gap-3 py-5 last:pb-0 lg:grid-cols-[1.1fr_1.5fr_0.8fr] lg:items-center lg:gap-8"
            >
              <span className="w-fit rounded-3xl rounded-bl-md bg-surface-muted px-4 py-2.5 font-medium">
                {line}
              </span>
              <span>
                <span aria-hidden="true" className="flex h-9 gap-1">
                  {categories.map(({ name, accepts }) => (
                    <span key={name} className={`flex-1 rounded-md ${barColor(name === category, accepts.includes(kind))}`} />
                  ))}
                </span>
                <span className="mt-2 block text-sm text-ink-muted">
                  {kind}: {offered.length} de {categories.length} categorias vão para a IA
                </span>
              </span>
              <span className="flex items-center gap-2.5 text-lg font-medium lg:justify-end lg:text-xl">
                <span aria-hidden="true" className="size-3 rounded-full bg-accent" />
                {category}
              </span>
            </li>
          );
        })}
      </ul>
    </figure>
  );
}

function barColor(isChosen: boolean, isOffered: boolean) {
  if (isChosen) return "bg-accent";
  return isOffered ? "bg-amber" : "bg-surface-muted ring-1 ring-line ring-inset";
}
