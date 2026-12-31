import { CaseHeading } from "@/components/ui/case-study/case-heading";
import { CASE_PARTS } from "@/components/ui/case-study/parts";
import { PanelScreen } from "@/components/ui/case-study/screens";
import { SectionMotion } from "@/components/ui/section-motion";
import edit from "@/assets/balance-me/edit.webp";

type Field = {
  name: string;
  value: string;
  rule: string;
  /** Who has the last word on the field. */
  by: "Código" | "IA";
};

const fields: readonly Field[] = [
  { name: "Valor", value: "R$ 85,40", rule: "Lido direto da frase", by: "Código" },
  { name: "Tipo", value: "Despesa", rule: "Pelo sinal ou pelo verbo", by: "Código" },
  { name: "Descrição", value: "A frase original", rule: "Guardada como veio", by: "Código" },
  { name: "Nome", value: "Mercado", rule: "Só vale se estiver na frase", by: "IA" },
  { name: "Categoria", value: "Alimentação", rule: "Só entre as que você criou", by: "IA" },
  { name: "Cartão", value: "Nubank", rule: "Só se você citar o cartão", by: "IA" },
  { name: "Data", value: "Hoje", rule: "Se a frase não disser outra", by: "IA" },
];

export function PhraseStory() {
  return (
    <SectionMotion
      id="frase"
      labelledBy="phrase-title"
      reveal={CASE_PARTS}
      className="grid gap-12 px-5 py-16 sm:px-8 lg:grid-cols-[1.35fr_1fr] lg:items-center lg:gap-16 lg:px-12 lg:py-24"
    >
      <div>
        <CaseHeading
          id="phrase-title"
          badge="A ideia"
          title={
            <>
              Sete campos em <span className="text-accent">uma frase</span>
            </>
          }
        >
          Controle financeiro costuma morrer no formulário: abrir o app, escolher
          a categoria, preencher tudo. Aqui a frase preenche. A IA lê o que
          depende de interpretação, e o código resolve o que não pode falhar.
        </CaseHeading>
        <PhraseArt />
      </div>
      <div data-case="part" className="rounded-panel bg-surface-muted px-8 pt-8 sm:px-16 lg:px-12 lg:pt-12">
        <div className="mx-auto max-h-[39rem] max-w-80 overflow-clip rounded-t-2xl">
          <PanelScreen
            src={edit}
            alt="Edição do lançamento no painel, com nome, valor, tipo, categoria, cartão, data e descrição já preenchidos pelo bot"
            sizes="20rem"
            className="w-full"
          />
        </div>
      </div>
    </SectionMotion>
  );
}

function PhraseArt() {
  return (
    <figure data-case="part" className="mt-8 lg:mt-10">
      <p className="w-fit rounded-3xl rounded-bl-md bg-ink px-5 py-4 text-xl leading-snug font-medium tracking-[-0.02em] text-white lg:px-7 lg:text-3xl">
        <Token>85,40</Token> no <Token>mercado</Token> com o <Token>nubank</Token>
      </p>
      <figcaption className="sr-only">Quem define cada campo do lançamento</figcaption>
      <ul className="mt-4 grid gap-2 sm:grid-cols-2">
        {fields.map(({ name, value, rule, by }) => (
          <li
            key={name}
            className="flex items-center justify-between gap-3 rounded-2xl border border-line px-4 py-3 leading-snug sm:last:col-span-2"
          >
            <span>
              <span className="text-sm text-ink-muted">{name}</span>
              <span className="block font-medium">{value}</span>
              <span className="block text-sm text-ink-muted">{rule}</span>
            </span>
            <span
              className={`shrink-0 rounded-full px-3 py-1 text-sm font-medium text-white ${by === "IA" ? "bg-accent" : "bg-ink"}`}
            >
              {by}
            </span>
          </li>
        ))}
      </ul>
    </figure>
  );
}

function Token({ children }: { children: string }) {
  return (
    <span className="underline decoration-amber decoration-3 underline-offset-[0.25em]">
      {children}
    </span>
  );
}
