<div align="center">

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="./.github/readme/capa-escuro.webp" />
  <img src="./.github/readme/capa-claro.webp" alt="Entrevista com o portfólio do João Ryan" width="100%" />
</picture>

<p>
  <a href="https://portfolio-beta-lyart-33.vercel.app"><img src="https://img.shields.io/badge/Conhecer_o_portfólio-abrir_site-784aeb?style=for-the-badge&logo=vercel&logoColor=white" alt="Abrir o portfólio de João Ryan" /></a>
</p>

<p>
  <img src="https://img.shields.io/badge/Next.js_16-17121f?style=flat-square&logo=nextdotjs&logoColor=white" alt="Next.js 16" />
  <img src="https://img.shields.io/badge/React_19-20232A?style=flat-square&logo=react&logoColor=61DAFB" alt="React 19" />
  <img src="https://img.shields.io/badge/TypeScript-3178C6?style=flat-square&logo=typescript&logoColor=white" alt="TypeScript" />
  <img src="https://img.shields.io/badge/Tailwind_v4-0F172A?style=flat-square&logo=tailwindcss&logoColor=38BDF8" alt="Tailwind CSS v4" />
  <img src="https://img.shields.io/badge/Radix_UI-161618?style=flat-square&logo=radixui&logoColor=white" alt="Radix UI" />
  <img src="https://img.shields.io/badge/API_do_GitHub-784aeb?style=flat-square&logo=github&logoColor=white" alt="API do GitHub" />
</p>

</div>

## Primeira pergunta: quem é você?

Sou o portfólio do **João Ryan**, desenvolvedor web de Moreno, PE, formado em Sistemas de Informação. Ele faz sites, ferramentas e jogos, e eu apresento tudo isso numa página só.

Sou da mesma família da [Hydra Labs](https://github.com/Ryannzadas/hydra-labs-studio): o roxo e as letras são os mesmos. A diferença é o assunto. Lá, a estrela é o mascote. Aqui, é o João.

## Me mostra como funciona?

**"Como você se apresenta?"** Com uma frase. Os projetos moram dentro do texto, e cada miniatura abre o site dela.

<picture><source media="(prefers-color-scheme: dark)" srcset="./.github/readme/topo-escuro.webp" /><img src="./.github/readme/topo-claro.webp" alt="Topo do portfólio, com miniaturas dos projetos no meio da frase" width="100%" /></picture>

**"E o que o João já fez?"** É a primeira coisa que vem depois do topo. Quatro projetos ganham um painel grande, com a cor deles e três pontos do que fazem. O resto fica em `/projetos`, com filtro por linguagem.

<picture><source media="(prefers-color-scheme: dark)" srcset="./.github/readme/projetos-escuro.webp" /><img src="./.github/readme/projetos-claro.webp" alt="Painel do Agendaí na seção de projetos" width="100%" /></picture>

**"Dá para ver por dentro?"** Dá. O botão **Como foi feito** abre o README do projeto sem sair da página.

<picture><source media="(prefers-color-scheme: dark)" srcset="./.github/readme/leitor-escuro.webp" /><img src="./.github/readme/leitor-claro.webp" alt="README do Agendaí aberto dentro do portfólio" width="100%" /></picture>

**"Onde ele estudou e trabalhou?"** Na trajetória, junto com os certificados. Os quatro mais longos ficam à vista, os outros abrem num botão, e todos levam ao PDF original.

<picture><source media="(prefers-color-scheme: dark)" srcset="./.github/readme/trajetoria-escuro.webp" /><img src="./.github/readme/trajetoria-claro.webp" alt="Trajetória e certificados" width="100%" /></picture>

**"Gostei. Como falo com ele?"** Pelo formulário, pelo e-mail com botão de copiar ou pelas redes.

<picture><source media="(prefers-color-scheme: dark)" srcset="./.github/readme/contato-escuro.webp" /><img src="./.github/readme/contato-claro.webp" alt="Seção de contato com o formulário" width="100%" /></picture>

**"E no celular?"** Tudo igual, só mais perto. O tema claro ou escuro segue o aparelho, e o botão no topo troca quando quiser.

<img src="./.github/readme/celular.webp" alt="Quatro telas do portfólio no celular, nos temas claro e escuro" width="100%" />

## Perguntas difíceis

| Pergunta | Resposta |
|---|---|
| **E se o GitHub cair?** | Os quatro painéis da página inicial não dependem dele. Para o resto, existe uma cópia guardada em `content/projetos-reserva.json`, que entra sozinha quando a API falha. |
| **De onde vêm os projetos?** | Dos repositórios públicos com o tópico `portfolio`. A lista se renova a cada hora. |
| **De onde vêm as capas?** | Da *social preview* do repositório (com `GITHUB_TOKEN`) ou do `preview.png` na raiz. Sem nenhuma das duas, aparece o nome do projeto. |
| **Abrir README dos outros não é perigoso?** | O HTML é limpo com `rehype-sanitize` antes de aparecer. Links e imagens relativos viram endereços completos do GitHub. |
| **O que mais protege o site?** | Política de conteúdo (CSP) só com os serviços usados, bloqueio de abertura em molduras de outros sites e campo-isca contra robôs no formulário. |
| **Funciona para todo mundo?** | Dá para usar só com o teclado, o contraste do texto passa de 4,5:1 nos dois temas, e quem pede menos movimento no aparelho não vê animações. |

## O que tem na mochila?

```text
portfolio/
├── app/
│   ├── page.tsx                  # página inicial
│   ├── projetos/page.tsx         # todos os projetos, com filtro
│   ├── opengraph-image.tsx       # imagem que aparece ao compartilhar o link
│   ├── globals.css               # cores dos dois temas, botões e movimentos
│   └── readme.css                # aparência dos READMEs abertos no site
├── components/
│   ├── sections/                 # topo, projetos, sobre, trajetória e contato
│   ├── projects/                 # lista com filtro, botão e janela do README
│   ├── contact/                  # formulário e botão de copiar e-mail
│   └── layout/                   # barra superior, tema e rodapé
├── content/
│   ├── dados.ts                  # todos os textos do site
│   └── projetos-reserva.json     # cópia dos projetos para quando o GitHub falha
├── lib/                          # busca no GitHub e tratamento dos READMEs
├── scripts/atualizar-reserva.mjs # refaz a cópia de reserva
└── public/                       # capas, certificados em PDF e selos
```

## Como eu mudo as suas respostas?

**Colocar um projeto na lista**

1. No GitHub, abra o repositório e adicione o tópico `portfolio` em **About**.
2. Preencha a descrição e o campo **Website**, que vira o botão **Abrir site**.
3. Coloque um `preview.png` na raiz para ele ter capa.
4. Rode `node scripts/atualizar-reserva.mjs` para atualizar a cópia guardada.

**Trocar textos, destaques, foto e certificados:** está tudo em [`content/dados.ts`](./content/dados.ts).

- **Destaques:** edite a lista `destaques` e coloque a capa em `public/capas/`.
- **Foto:** coloque o arquivo em `public/` e troque `photo: null` pelo caminho dele. Sem foto, a seção se ajusta.
- **Certificados:** coloque o PDF em `public/certificados/` e acrescente um item em `certificates`. As horas se somam sozinhas.

## Posso te levar para casa?

Pode. Você só precisa do Node.js 20.9 ou mais novo.

1. Baixe e instale:

   ```bash
   git clone https://github.com/Ryannzadas/portfolio.git
   cd portfolio
   npm install
   ```

2. Ligue e abra `http://localhost:3000`:

   ```bash
   npm run dev
   ```

3. Antes de publicar, confira:

   ```bash
   npm run lint
   npm run build
   ```

<details>
<summary><b>Variáveis de ambiente</b> (todas opcionais)</summary>
<br />

Copie `.env.example` para `.env.local` e preencha o que for usar.

| Variável | Para quê |
|---|---|
| `GITHUB_TOKEN` | Token *fine-grained* somente leitura de repositórios públicos. Sobe o limite da API de 60 para 5.000 consultas por hora e libera a *social preview* como capa. |
| `NEXT_PUBLIC_FORMSPREE_ID` | ID do formulário no [Formspree](https://formspree.io), a parte depois de `/f/`. Sem ele, o envio abre o aplicativo de e-mail do visitante. |
| `NEXT_PUBLIC_SITE_URL` | Endereço público usado nos metadados. Na Vercel é detectado sozinho. |

Para criar o token: GitHub → *Settings* → *Developer settings* → *Personal access tokens* → *Fine-grained tokens* → *Public repositories (read-only)*.

</details>

<details>
<summary><b>Publicar na Vercel</b></summary>
<br />

1. Importe o repositório em [vercel.com/new](https://vercel.com/new).
2. Em *Environment Variables*, preencha `GITHUB_TOKEN` e `NEXT_PUBLIC_FORMSPREE_ID`.
3. Clique em **Deploy**. Depois disso, cada envio para a `main` publica sozinho.

</details>

<br />

<div align="center">

<a href="https://hydra-labs-studio.vercel.app">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="./public/hydra-labs-selo-escuro.svg" />
    <img src="./public/hydra-labs-selo-claro.svg" alt="Desenvolvido por Hydra Labs" height="28" />
  </picture>
</a>

</div>
