import { RunIt } from "@/components/ui/case-study/run-it";
import { balanceMeRepository } from "@/config/site";

const commands = [
  `git clone ${balanceMeRepository}.git`,
  "cd BalanceMe",
  "composer install",
  "cp .env.example .env",
  "php artisan key:generate",
  "php artisan migrate --seed",
  "npm install",
  "composer dev",
] as const;

const notes = [
  {
    title: "Para conversar com o bot",
    text: "Crie um bot no BotFather, do próprio Telegram, e suba a IA com o Docker. O passo a passo está no README.",
  },
  {
    title: "Sem domínio, sem servidor",
    text: "Em casa, um comando busca as mensagens no Telegram. Se a internet cair, ele tenta de novo em cinco segundos.",
  },
] as const;

export function Install() {
  return (
    <RunIt repository={balanceMeRepository} commands={commands} notes={notes}>
      Não existe uma versão no ar: cada pessoa instala a sua, e os lançamentos
      ficam com ela. O painel funciona sozinho; o bot e a IA entram depois.
    </RunIt>
  );
}
