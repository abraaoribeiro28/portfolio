/** The made-up accounts of the screenshots, so drawings and prints tell the same story. */
export const ACCOUNT_LIMIT = 15;

export const accounts = [
  { name: "fotos", used: 13.8, incoming: 0, color: "hsl(0 70% 50%)" },
  { name: "trabalho", used: 11.6, incoming: 0, color: "hsl(137 70% 50%)" },
  { name: "estudos", used: 5.1, incoming: 1.806, color: "hsl(275 70% 50%)" },
  { name: "backup", used: 4.6, incoming: 2.246, color: "hsl(52 70% 50%)" },
] as const;

export const formatGb = (value: number) =>
  `${value.toLocaleString("pt-BR", { maximumFractionDigits: 1 })} GB`;
