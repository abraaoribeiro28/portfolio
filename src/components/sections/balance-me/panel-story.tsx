import { CaseHeading } from "@/components/ui/case-study/case-heading";
import { Notes } from "@/components/ui/case-study/notes";
import { CASE_PARTS } from "@/components/ui/case-study/parts";
import { PanelScreen, PhoneScreen } from "@/components/ui/case-study/screens";
import { SectionMotion } from "@/components/ui/section-motion";
import charts from "@/assets/balance-me/charts.webp";
import mobileCharts from "@/assets/balance-me/mobile-charts.webp";
import recent from "@/assets/balance-me/recent.webp";
import { Chat, Reply, Sent } from "./chat";

const notes = [
  {
    title: "Seis consultas viraram uma",
    text: "Saldo, mês atual e mês anterior eram somados um por vez. Agora uma consulta só traz os seis totais, com índices feitos para ela.",
  },
  {
    title: "Um cálculo, dois lugares",
    text: "O /resumo do bot usa o mesmo código do painel. Os números não têm como discordar.",
  },
  {
    title: "O ponto que valia cem vezes mais",
    text: "Um valor como 85.40 perdia o ponto e era salvo como 8.540. Agora o formato é reconhecido antes, e há testes para cada um.",
  },
] as const;

export function PanelStory() {
  return (
    <SectionMotion
      id="painel"
      labelledBy="panel-title"
      reveal={CASE_PARTS}
      className="px-5 pb-16 sm:px-8 lg:px-12 lg:pb-24"
    >
      <CaseHeading
        id="panel-title"
        badge="Painel"
        title={
          <>
            Do chat ao gráfico, <span className="text-accent">o mesmo número</span>
          </>
        }
      >
        O painel mostra para onde o dinheiro vai, por mês, categoria e cartão. Se
        você só quer o total, pergunte ao bot.
      </CaseHeading>

      <div className="mt-10 grid gap-3 lg:mt-14 lg:grid-cols-[1fr_20rem] lg:gap-5">
        <div className="grid gap-3 lg:gap-5">
          <div data-case="part" className="hidden rounded-panel bg-surface-muted p-5 sm:block lg:p-8">
            <PanelScreen
              src={charts}
              alt="Receitas e despesas dos últimos seis meses, ao lado das despesas do mês por categoria"
              sizes="(min-width: 64rem) 62vw, 88vw"
              className="w-full"
            />
          </div>
          <div
            data-case="part"
            className="grid items-center gap-6 rounded-panel bg-surface-muted p-5 md:grid-cols-[1fr_1.35fr] lg:gap-8 lg:p-8"
          >
            <Chat>
              <Sent>quanto gastei esse mês?</Sent>
              <Reply>
                <span className="font-medium">Resumo de 12/2026</span>
                <span className="mt-2 block">Receitas: R$ 6.683,51</span>
                <span className="block text-ink-muted">+9,9% em relação ao mês anterior</span>
                <span className="mt-1 block">Despesas: R$ 3.607,17</span>
                <span className="block text-ink-muted">+4,2% em relação ao mês anterior</span>
                <span className="mt-2 block">Saldo total: R$ 15.068,70</span>
              </Reply>
            </Chat>
            <PanelScreen
              src={recent}
              alt="Transações recentes: os três lançamentos enviados pelo bot aparecem no topo"
              sizes="(min-width: 64rem) 34vw, (min-width: 48rem) 50vw, 88vw"
              className="w-full"
            />
          </div>
        </div>
        <div data-case="part" className="rounded-panel bg-ember-rise p-6 lg:grid lg:items-center">
          <PhoneScreen
            src={mobileCharts}
            alt="Os mesmos gráficos no celular, no tema escuro"
            sizes="18rem"
            className="mx-auto max-w-72"
          />
        </div>
      </div>

      <Notes notes={notes} className="mt-10 lg:mt-16 lg:grid-cols-3" />
    </SectionMotion>
  );
}
