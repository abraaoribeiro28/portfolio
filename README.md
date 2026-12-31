<div align="center">

<img src=".github/hero.webp" alt="Página inicial do portfólio: o título “Ideias que viram software”, o retrato de Abraão e a apresentação" width="100%">

<br>
<br>

# Abraão · Engenheiro de Software

Meu portfólio: quem eu sou, o que já construí e como falar comigo.

![Next.js 16](https://img.shields.io/badge/Next.js_16-c2410c?style=for-the-badge&logo=nextdotjs&logoColor=white)
![React 19](https://img.shields.io/badge/React_19-c2410c?style=for-the-badge&logo=react&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-c2410c?style=for-the-badge&logo=typescript&logoColor=white)
![Tailwind CSS 4](https://img.shields.io/badge/Tailwind_CSS_4-c2410c?style=for-the-badge&logo=tailwindcss&logoColor=white)

[LinkedIn](https://www.linkedin.com/in/abraao-ribeiro/) · [Instagram](https://www.instagram.com/abraao_ribeir0/) · [E-mail](mailto:abraaobeiro@gmail.com)

</div>

## Destaques

- **Animações sem biblioteca.** Entradas, profundidade e carrossel usam CSS nativo e scripts pequenos, pensados para continuar leves em celulares antigos.
- **Carrossel guiado pela rolagem.** Descer a página move os projetos para o lado, e subir desfaz o movimento.
- **Camadas que seguem o mouse.** A hero e o rodapé reagem ao cursor em telas grandes.
- **Conteúdo sempre acessível.** Tudo aparece sem JavaScript, funciona pelo teclado e respeita a preferência por menos movimento.

## Como rodar

Requer Node.js 20.9 ou mais recente.

```bash
git clone https://github.com/abraaoribeiro28/portfolio.git
cd portfolio
npm install
npm run dev
```

O site abre em [localhost:3000](http://localhost:3000).

| Comando         | Descrição                    |
| --------------- | ---------------------------- |
| `npm run dev`   | Servidor de desenvolvimento  |
| `npm run build` | Build de produção            |
| `npm start`     | Executa o build de produção  |
| `npm run lint`  | Análise estática com ESLint  |

## Estrutura

```text
src
├── app             rotas, layout, metadados e tema (globals.css)
├── assets          imagens importadas pelos componentes
├── components
│   ├── layout      cabeçalho, menu e rodapé
│   ├── sections    seções da página, uma pasta por seção
│   └── ui          peças reutilizáveis
├── config
│   └── site.ts     nome, cargo, navegação, contato, redes sociais, projetos, serviços e trajetória
└── lib
    └── motion.ts   efeitos de rolagem e de mouse usados pelas seções
```

## Direitos

© 2026 Abraão Ribeiro. O código está aberto para consulta. Não é permitido reutilizar o design, os textos ou as imagens.
