import type { ComponentType, ReactNode, SVGProps } from "react";
import { CloudIcon, ServerIcon, WindowIcon } from "@/components/ui/icons";

type FlowProps = {
  label: string;
  title: string;
  steps: readonly string[];
  children: ReactNode;
};

/** The drawing is decorative: the numbered steps below it tell the same story. */
function Flow({ label, title, steps, children }: FlowProps) {
  return (
    <article
      data-case="part"
      className="flex flex-col rounded-panel bg-surface p-5 text-ink shadow-card lg:p-8"
    >
      <p className="text-sm text-ink-muted lg:text-base">{label}</p>
      <h3 className="mt-1 text-2xl leading-tight font-medium tracking-[-0.025em] lg:text-3xl">
        {title}
      </h3>
      <div aria-hidden="true" className="my-auto py-7 lg:py-9">
        {children}
      </div>
      <ol className="space-y-3 leading-snug">
        {steps.map((step, index) => (
          <li key={step} className="flex gap-3">
            <StepNumber>{index + 1}</StepNumber>
            <span className="pt-0.5 text-pretty">{step}</span>
          </li>
        ))}
      </ol>
    </article>
  );
}

function StepNumber({ children }: { children: ReactNode }) {
  return (
    <span className="grid size-7 shrink-0 place-items-center rounded-full bg-accent text-sm font-medium text-white tabular-nums">
      {children}
    </span>
  );
}

type NodeProps = { Icon: ComponentType<SVGProps<SVGSVGElement>>; name: string };

/** Shrinks on the narrowest phones, so that the link numbers still fit between. */
function Node({ Icon, name }: NodeProps) {
  return (
    <div className="relative z-10 flex w-12 shrink-0 flex-col items-center gap-2 text-xs font-medium min-[22.5rem]:w-16 lg:w-24 lg:text-base">
      <span className="grid size-12 place-items-center rounded-2xl bg-ink text-white min-[22.5rem]:size-16 lg:size-20 lg:rounded-3xl">
        <Icon className="size-7 lg:size-9" />
      </span>
      {name}
    </div>
  );
}

/** A heavy link carries the whole file; a light one, a short message. */
function Link({ number, heavy = false }: { number: number; heavy?: boolean }) {
  return (
    <div className="relative mt-6 h-0 flex-1 min-[22.5rem]:mt-8 lg:mt-10">
      <span
        className={`absolute inset-x-1 -translate-y-1/2 ${heavy ? "h-2.5 rounded-full bg-accent-vivid" : "border-t-2 border-dashed border-ink/40"}`}
      />
      <span className="absolute left-1/2 -translate-1/2 rounded-full ring-4 ring-surface">
        <StepNumber>{number}</StepNumber>
      </span>
    </div>
  );
}

export function UploadBefore() {
  return (
    <Flow
      label="Primeira versão"
      title="Dois envios do mesmo arquivo"
      steps={[
        "O navegador manda o arquivo inteiro ao servidor.",
        "O servidor carrega tudo na memória e manda de novo ao Google.",
      ]}
    >
      <div className="flex items-start">
        <Node Icon={WindowIcon} name="Navegador" />
        <Link number={1} heavy />
        <Node Icon={ServerIcon} name="Servidor" />
        <Link number={2} heavy />
        <Node Icon={CloudIcon} name="Google" />
      </div>
    </Flow>
  );
}

/** How many 8 MB pieces the drawing shows on the way. */
const PIECES = [0, 1, 2, 3, 4];

export function UploadNow() {
  return (
    <Flow
      label="Como funciona hoje"
      title="Um envio só, direto ao Google"
      steps={[
        "O navegador informa apenas nome, tamanho e tipo.",
        "O servidor abre uma sessão no Google e devolve o endereço de envio.",
        "O navegador manda o arquivo para esse endereço, em partes de 8 MB.",
      ]}
    >
      <div className="flex items-start">
        <Node Icon={WindowIcon} name="Navegador" />
        <Link number={1} />
        <Node Icon={ServerIcon} name="Servidor" />
        <Link number={2} />
        <Node Icon={CloudIcon} name="Google" />
      </div>
      {/* Passes below the server, from the first node to the last. */}
      <div className="relative mx-6 mt-2 h-14 min-[22.5rem]:mx-8 rounded-b-3xl border-x-[0.625rem] border-b-[0.625rem] border-accent-vivid lg:mx-12 lg:h-16">
        <span className="absolute inset-x-6 -bottom-2 flex justify-between lg:inset-x-10">
          {PIECES.map((piece) => (
            <span
              key={piece}
              data-case="piece"
              style={{ animationDelay: `${300 + piece * 110}ms` }}
              className="size-1.5 rounded-xs bg-white"
            />
          ))}
        </span>
        <span className="absolute top-full left-1/2 -translate-x-1/2 -translate-y-[calc(50%-0.3125rem)] rounded-full ring-4 ring-surface">
          <StepNumber>3</StepNumber>
        </span>
      </div>
    </Flow>
  );
}
