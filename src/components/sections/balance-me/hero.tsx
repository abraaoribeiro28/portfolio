import { CaseHero } from "@/components/ui/case-study/case-hero";
import { WindowScreen } from "@/components/ui/case-study/screens";
import { ChatIcon, ShieldIcon, SparkIcon } from "@/components/ui/icons";
import dashboard from "@/assets/balance-me/dashboard.webp";
import { balanceMeRepository } from "@/config/site";
import { Chat, EntryLines, Reply, Sent } from "./chat";
import { batch } from "./entries";

const highlights = [
  {
    Icon: ChatIcon,
    title: "Lançamentos pelo Telegram",
    text: "Até dez em uma mensagem, escritos do seu jeito.",
  },
  {
    Icon: SparkIcon,
    title: "IA na própria máquina",
    text: "Nenhum serviço de IA de fora lê os seus gastos.",
  },
  {
    Icon: ShieldIcon,
    title: "Respostas conferidas",
    text: "Regras no código validam o que o modelo sugere.",
  },
] as const;

export function Hero() {
  return (
    <CaseHero
      name="BalanceMe"
      lead="Finanças pessoais sem formulário: você conta o gasto no Telegram, e uma IA que roda na sua máquina entende, classifica e lança no painel."
      repository={balanceMeRepository}
      highlights={highlights}
    >
      <div className="relative">
        <WindowScreen
          src={dashboard}
          path="/dashboard"
          alt="Painel com saldo, receitas e despesas do mês, comparação dos últimos seis meses e gastos por categoria"
          sizes="(min-width: 64rem) 80vw, 92vw"
          preload
          className="-mb-6 hidden sm:block lg:mr-[14%] lg:-mb-16"
        />
        <ChatPhone />
      </div>
    </CaseHero>
  );
}

/** Alone on small screens; in front of the dashboard on the others. */
function ChatPhone() {
  return (
    <div className="mx-auto -mb-10 max-w-80 rounded-[2.25rem] bg-ink p-2 text-ink shadow-card ring-1 ring-white/15 sm:absolute sm:right-4 sm:-bottom-10 sm:mb-0 sm:w-80 lg:right-0 lg:bottom-0 lg:w-88 lg:max-w-88 lg:-translate-y-6">
      <div className="overflow-clip rounded-[1.75rem] bg-surface-muted">
        <p className="border-b border-line bg-surface px-5 py-3.5 font-medium">
          BalanceMe <span className="ml-1 text-sm font-normal text-ink-muted">bot</span>
        </p>
        <Chat className="px-3 pt-4 pb-16">
          <Sent>
            {batch.map(({ line }) => (
              <span key={line} className="block">
                {line}
              </span>
            ))}
          </Sent>
          <Reply>
            <span className="font-medium">3 lançamentos registrados:</span>
            <EntryLines entries={batch} />
          </Reply>
        </Chat>
      </div>
    </div>
  );
}
