import { CheckIcon } from "@/components/ui/icons";
import { AreaChart } from "./area-chart";
import { ArtCard } from "./art-card";
import { HeadlineNumber } from "./headline-number";
import { order } from "./order";

const routine = [
  { task: "Backup", status: "todo dia" },
  { task: "Atualizações", status: "em dia" },
  { task: "Site no ar", status: "monitorado" },
] as const;

/** A sample page getting faster, and the care that goes on after it. */
export function SupportArt() {
  return (
    <ArtCard title="Tempo de carregamento" detail="Exemplo">
      <HeadlineNumber value="0,9 s" change="75%" direction="down" />
      <AreaChart
        id="support-loading"
        values={[0.92, 1, 0.9, 0.96, 0.46, 0.27, 0.23, 0.25]}
        labels={["jan", "fev", "mar", "abr"]}
        highlight={{ index: 6, note: "Otimizado" }}
      />
      <ul className="shrink-0 divide-y divide-line text-sm lg:text-lg">
        {routine.map(({ task, status }, index) => (
          <li
            key={task}
            data-art="pop"
            style={order(5 + index)}
            className="flex items-center gap-3 py-2.5 lg:py-[clamp(0.625rem,1.6svh,1rem)]"
          >
            <span className="grid size-6 place-items-center rounded-full bg-good/25 lg:size-8">
              <CheckIcon strokeWidth={2.25} className="size-3.5 lg:size-4" />
            </span>
            <span className="font-medium">{task}</span>
            <span className="ml-auto text-ink-muted">{status}</span>
          </li>
        ))}
      </ul>
    </ArtCard>
  );
}
