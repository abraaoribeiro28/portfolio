import { CaseHeading } from "@/components/ui/case-study/case-heading";
import { Detail, DetailScreen } from "@/components/ui/case-study/detail";
import { CASE_PARTS } from "@/components/ui/case-study/parts";
import { CheckIcon } from "@/components/ui/icons";
import { SectionMotion } from "@/components/ui/section-motion";
import link from "@/assets/balance-me/link.webp";
import { Chat, EntryLines, Reply, Sent } from "./chat";
import { batch } from "./entries";

export function Details() {
  return (
    <SectionMotion
      id="detalhes"
      labelledBy="details-title"
      reveal={CASE_PARTS}
      className="px-3 pb-3"
    >
      <div className="px-2 sm:px-5 lg:px-9">
        <CaseHeading
          id="details-title"
          badge="Detalhes"
          title={
            <>
              Quando algo <span className="text-accent">sai do roteiro</span>
            </>
          }
        >
          Queda, engano, repetição, visita indesejada: cada caso tem uma saída.
        </CaseHeading>
      </div>

      <ul className="mt-10 grid gap-3 md:grid-cols-2 lg:mt-14 lg:grid-cols-6 lg:gap-5">
        <Detail
          title="A IA caiu no meio"
          text="O que já foi salvo é avisado e pode ser desfeito. O resto, você tenta de novo."
          className="lg:col-span-3"
        >
          <Chat className="pr-5 pb-5 lg:pr-8 lg:pb-8">
            <Sent>
              {batch.map(({ line }) => (
                <span key={line} className="block">
                  {line}
                </span>
              ))}
            </Sent>
            <Reply>
              <span className="font-medium">2 lançamentos registrados:</span>
              <EntryLines entries={batch.slice(0, 2)} />
              <span className="mt-3 block border-t border-line pt-3">
                Não consegui falar com a IA agora. Tente novamente em instantes.
              </span>
            </Reply>
          </Chat>
        </Detail>
        <Detail
          title="Um comando desfaz o lote"
          text="Lançou errado? O /desfazer apaga tudo o que veio da última mensagem, por até uma hora."
          className="lg:col-span-3"
        >
          <Chat className="my-auto pr-5 pb-5 lg:pr-8 lg:pb-8">
            <Sent>/desfazer</Sent>
            <Reply>Lançamento “Mercado”, “Uber”, “Freela” removido.</Reply>
            <Sent>/desfazer</Sent>
            <Reply>Não há lançamento recente para desfazer.</Reply>
          </Chat>
        </Detail>
        <Detail
          title="Vínculo de uso único"
          text="O painel gera um código, você envia ao bot e ele deixa de valer. Cada chat pertence a uma conta só."
          className="lg:col-span-2"
        >
          <DetailScreen
            src={link}
            alt="Configurações do Telegram no painel, com o comando de vínculo e o código para enviar ao bot"
            sizes="(min-width: 64rem) 30vw, (min-width: 48rem) 46vw, 94vw"
            className="aspect-[4/3] object-left-top"
          />
        </Detail>
        <Detail
          title="Uma porta que não existe"
          text="O endereço que recebe as mensagens só atende o Telegram, que envia um segredo combinado."
          className="lg:col-span-2"
        >
          <DoorArt />
        </Detail>
        <Detail
          title="Juntar antes de proibir"
          text="Para impedir nomes repetidos, a atualização do banco primeiro une os iguais e leva os lançamentos junto."
          className="md:col-span-2 lg:col-span-2"
        >
          <MergeArt />
        </Detail>
        <Detail
          title="82 testes automáticos no painel"
          text="Boa parte tenta fazer o que não pode, como editar o lançamento de outra pessoa."
          className="md:col-span-2 lg:col-span-6"
        >
          <TestList />
        </Detail>
      </ul>
    </SectionMotion>
  );
}

const visitors = [
  { who: "Telegram, com o segredo", answer: "204", meaning: "recebido" },
  { who: "Segredo errado", answer: "404", meaning: "não existe" },
  { who: "Sem segredo", answer: "404", meaning: "não existe" },
] as const;

function DoorArt() {
  return (
    <ul className="mr-5 mb-5 divide-y divide-line rounded-2xl bg-surface px-5 lg:mr-8 lg:mb-8">
      {visitors.map(({ who, answer, meaning }) => (
        <li key={who} className="flex items-center justify-between gap-4 py-4 leading-snug">
          <span>{who}</span>
          <span className="shrink-0 text-right">
            <span className="block text-xl font-medium tabular-nums">{answer}</span>
            <span className="block text-sm text-ink-muted">{meaning}</span>
          </span>
        </li>
      ))}
    </ul>
  );
}

/** Two categories with the same name become one, with the entries of both. */
function MergeArt() {
  return (
    <div className="pr-5 pb-5 text-center lg:pr-8 lg:pb-8">
      <p className="grid grid-cols-2 gap-3">
        <MergeBox name="Mercado" count="12 lançamentos" />
        <MergeBox name="Mercado" count="5 lançamentos" />
      </p>
      <svg
        viewBox="0 0 200 40"
        preserveAspectRatio="none"
        aria-hidden="true"
        className="my-2 h-10 w-full fill-none stroke-ink/35"
      >
        <path d="M50 0C50 28 100 12 100 40M150 0C150 28 100 12 100 40" strokeWidth="1.5" vectorEffect="non-scaling-stroke" />
      </svg>
      <p className="rounded-2xl bg-ink px-4 py-4 text-white">
        <span className="block text-xl font-medium">Mercado</span>
        <span className="text-white/80">17 lançamentos</span>
      </p>
    </div>
  );
}

function MergeBox({ name, count }: { name: string; count: string }) {
  return (
    <span className="rounded-2xl bg-surface px-3 py-3 leading-snug">
      <span className="block font-medium">{name}</span>
      <span className="text-sm text-ink-muted">{count}</span>
    </span>
  );
}

const tested = [
  "Login, cadastro e senha",
  "Dados de outra pessoa bloqueados",
  "Totais e variação do mês",
  "Valores com vírgula ou ponto",
  "Nomes únicos por pessoa",
  "Lançamento sem categoria nem cartão",
] as const;

function TestList() {
  return (
    <ul className="mr-5 mb-5 grid gap-x-8 rounded-2xl bg-surface px-5 py-2 sm:grid-cols-2 lg:mr-8 lg:mb-8 lg:grid-cols-3 lg:px-6">
      {tested.map((item) => (
        <li key={item} className="flex items-center gap-3 py-3 leading-snug">
          <span className="grid size-6 shrink-0 place-items-center rounded-full bg-good/25">
            <CheckIcon strokeWidth={2.5} className="size-3.5" />
          </span>
          {item}
        </li>
      ))}
    </ul>
  );
}
