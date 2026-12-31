import Image, { type StaticImageData } from "next/image";
import type { ReactNode } from "react";
import { CheckIcon } from "@/components/ui/icons";
import { SectionMotion } from "@/components/ui/section-motion";
import disconnect from "@/assets/cluster-drive/disconnect.webp";
import firstAccess from "@/assets/cluster-drive/first-access.webp";
import preview from "@/assets/cluster-drive/preview.webp";
import trash from "@/assets/cluster-drive/trash.webp";
import { CaseHeading } from "./case-heading";
import { CASE_PARTS } from "./parts";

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
              O que quase <span className="text-accent">ninguém nota</span>
            </>
          }
        >
          Pequenas decisões que evitam erro, espera ou dor de cabeça.
        </CaseHeading>
      </div>

      <ul className="mt-10 grid gap-3 md:grid-cols-2 lg:mt-14 lg:grid-cols-6 lg:gap-5">
        <Detail
          title="Abrir sem baixar"
          text="Imagem, vídeo, áudio, PDF e texto abrem no próprio painel. O arquivo é exibido isolado, sem poder mexer no resto da página."
          className="md:col-span-2 lg:col-span-4"
        >
          <Screen
            src={preview}
            alt="Foto aberta em uma janela sobre a lista de arquivos"
            sizes="(min-width: 64rem) 64vw, 94vw"
            className="aspect-[4/3] object-[60%_50%] sm:aspect-[16/9]"
          />
        </Detail>
        <Detail
          title="A primeira porta fechada"
          text="Só cria o administrador quem tem o código mostrado no terminal. Depois disso, a página se fecha."
          className="lg:col-span-2"
        >
          <Screen
            src={firstAccess}
            alt="Tela de primeiro acesso, que pede o código antes dos dados do administrador"
            sizes="(min-width: 64rem) 30vw, (min-width: 48rem) 46vw, 94vw"
            className="aspect-[4/3] object-top lg:h-full"
          />
        </Detail>
        <Detail
          title="Lixeira em lote"
          text="Até 20 pedidos saem ao mesmo tempo. O que falhar continua marcado, com um aviso."
          className="lg:col-span-3"
        >
          <Screen
            src={trash}
            alt="Confirmação para mover quatro arquivos selecionados para a lixeira"
            sizes="(min-width: 64rem) 46vw, (min-width: 48rem) 46vw, 94vw"
            className="aspect-[16/11]"
          />
        </Detail>
        <Detail
          title="Sair de verdade"
          text="Desconectar uma conta também cancela o acesso no Google. Nenhum arquivo é apagado."
          className="lg:col-span-3"
        >
          <Screen
            src={disconnect}
            alt="Confirmação para desconectar uma conta, com o aviso de que nada é apagado"
            sizes="(min-width: 64rem) 46vw, (min-width: 48rem) 46vw, 94vw"
            className="aspect-[16/11]"
          />
        </Detail>
        <Detail
          title="Uma cor para cada conta"
          text="Cada conta nova dá um giro de 137,5° no círculo de cores. Assim, ela nasce longe da cor anterior."
          className="lg:col-span-3"
        >
          <ColorWheel />
        </Detail>
        <Detail
          title="29 testes automáticos"
          text="Eles usam respostas simuladas do Google, então rodam sem internet e sem conta de verdade."
          className="lg:col-span-3"
        >
          <TestList />
        </Detail>
      </ul>
    </SectionMotion>
  );
}

type DetailProps = {
  title: string;
  text: string;
  className: string;
  children: ReactNode;
};

function Detail({ title, text, className, children }: DetailProps) {
  return (
    <li
      data-case="part"
      className={`flex flex-col overflow-clip rounded-panel bg-surface-muted ${className}`}
    >
      <div className="p-5 lg:p-8">
        <h3 className="text-2xl leading-tight font-medium tracking-[-0.025em]">{title}</h3>
        <p className="mt-2 max-w-xl leading-snug text-pretty text-ink-muted lg:text-lg lg:leading-snug">
          {text}
        </p>
      </div>
      <div className="flex min-h-0 flex-1 flex-col justify-end pl-5 lg:pl-8">{children}</div>
    </li>
  );
}

type ScreenProps = {
  src: StaticImageData;
  alt: string;
  sizes: string;
  className: string;
};

/** Runs off the bottom right corner of the card. */
function Screen({ src, alt, sizes, className }: ScreenProps) {
  return (
    <Image
      src={src}
      alt={alt}
      sizes={sizes}
      className={`w-full rounded-tl-2xl object-cover shadow-card ring-1 ring-ink/10 ${className}`}
    />
  );
}

const TURN = 137.5;
const WHEEL_ACCOUNTS = 7;

function ColorWheel() {
  return (
    <div aria-hidden="true" className="flex justify-center pr-5 pb-6 lg:pr-8 lg:pb-9">
      <svg viewBox="-110 -110 220 220" className="w-full max-w-64">
        <circle r="78" className="fill-none stroke-line" strokeWidth="1.5" />
        {Array.from({ length: WHEEL_ACCOUNTS }, (_, index) => {
          const hue = (index * TURN) % 360;

          return (
            <g key={index} transform={`rotate(${hue})`}>
              <path d="M0 -26V-60" stroke={`hsl(${hue} 70% 50%)`} strokeWidth="3" strokeLinecap="round" />
              <circle cy="-80" r="19" fill={`hsl(${hue} 70% 50%)`} />
              <circle cy="-80" r="11" className="fill-surface" />
              <text
                transform={`translate(0 -80) rotate(${-hue})`}
                textAnchor="middle"
                dominantBaseline="central"
                className="fill-ink text-[0.8rem] font-medium"
              >
                {index + 1}
              </text>
            </g>
          );
        })}
        <text textAnchor="middle" dominantBaseline="central" className="fill-ink text-[0.95rem] font-medium">
          137,5°
        </text>
      </svg>
    </div>
  );
}

const tested = [
  "Primeiro acesso e login",
  "Trava depois de cinco senhas erradas",
  "Rotas fechadas para quem não entrou",
  "Lixeira em lote e seleção por intervalo",
  "Sincronizar e desconectar contas",
] as const;

function TestList() {
  return (
    <ul className="mr-5 mb-5 divide-y divide-line rounded-2xl bg-surface px-5 lg:mr-8 lg:mb-8 lg:px-6">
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
