export type EntryKind = "Receita" | "Despesa";

/** Marks and amounts of each kind, readable on white. */
export const KIND_COLOR: Record<EntryKind, string> = {
  Receita: "#07805c",
  Despesa: "#be123c",
};

export type Entry = {
  /** The piece of the message this entry came from. */
  line: string;
  name: string;
  kind: EntryKind;
  amount: string;
  category: string;
  card?: string;
};

/** One message, three entries. The same ones appear in the screenshots. */
export const batch: readonly Entry[] = [
  {
    line: "85,40 no mercado com o nubank",
    name: "Mercado",
    kind: "Despesa",
    amount: "R$ 85,40",
    category: "Alimentação",
    card: "Nubank",
  },
  {
    line: "32 de uber",
    name: "Uber",
    kind: "Despesa",
    amount: "R$ 32,00",
    category: "Transporte",
  },
  {
    line: "+ 1400 do freela do site",
    name: "Freela",
    kind: "Receita",
    amount: "R$ 1.400,00",
    category: "Freelance",
  },
];
