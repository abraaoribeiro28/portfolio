# Portfólio | Abraão

Portfólio de Abraão, engenheiro de software. Feito com Next.js 16 (App Router), React 19, TypeScript e Tailwind CSS 4.

## Comandos

| Comando         | Descrição                         |
| --------------- | --------------------------------- |
| `npm run dev`   | Servidor de desenvolvimento       |
| `npm run build` | Build de produção                 |
| `npm start`     | Executa o build de produção       |
| `npm run lint`  | Análise estática com ESLint       |

## Estrutura

- `src/app`: rotas, layout, metadados e tema (`globals.css`)
- `src/components/layout`: cabeçalho, menu e rodapé
- `src/components/sections`: seções da página, uma pasta por seção
- `src/components/ui`: peças reutilizáveis
- `src/lib/motion.ts`: efeitos de rolagem usados pelas seções
- `src/config/site.ts`: nome, cargo, navegação, contato, redes sociais e projetos
- `src/assets`: imagens importadas pelos componentes
