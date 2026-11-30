<div align="center">

<img src="./.github/readme/banner.webp" alt="João Ryan da Silva Santos — Portfólio pessoal" width="100%" />

<p>
  <a href="https://portfolio-beta-lyart-33.vercel.app"><img src="https://img.shields.io/badge/Abrir_portfólio-portfolio--beta--lyart--33.vercel.app-b07cff?style=for-the-badge&logo=vercel&logoColor=09090b" alt="Abrir o portfólio de João Ryan" /></a>
</p>

<p>
  <img src="https://img.shields.io/badge/Next.js_16-09090b?style=flat-square&logo=nextdotjs&logoColor=white" alt="Next.js 16" />
  <img src="https://img.shields.io/badge/React_19-20232A?style=flat-square&logo=react&logoColor=61DAFB" alt="React 19" />
  <img src="https://img.shields.io/badge/TypeScript-3178C6?style=flat-square&logo=typescript&logoColor=white" alt="TypeScript" />
  <img src="https://img.shields.io/badge/Tailwind_v4-0F172A?style=flat-square&logo=tailwindcss&logoColor=38BDF8" alt="Tailwind CSS v4" />
  <img src="https://img.shields.io/badge/GSAP_·_ScrollTrigger-0AE448?style=flat-square&logo=greensock&logoColor=black" alt="GSAP" />
  <img src="https://img.shields.io/badge/Framer_Motion-FFF312?style=flat-square&logo=framer&logoColor=black" alt="Framer Motion" />
  <img src="https://img.shields.io/badge/Lenis-141210?style=flat-square" alt="Lenis" />
  <img src="https://img.shields.io/badge/Radix_UI-161618?style=flat-square&logo=radixui&logoColor=white" alt="Radix UI" />
  <img src="https://img.shields.io/badge/GitHub_API-111114?style=flat-square&logo=github&logoColor=ededef" alt="GitHub API" />
</p>

</div>

---

## Apresentação

O portfólio pessoal de **João Ryan da Silva Santos** (`Moreno, PE · 8.12°S 35.09°W`) foi desenhado como uma publicação editorial cinética: tipografia de alto impacto em `Space Grotesk` com contorno vazado (`text-outline`), grão de filme sutil (`noise.png`), rolagem fluida e microinterações físicas pensadas para não bloquear a primeira pintura da página.

Toda a parte autoral — bio, formação, experiências, habilidades e certificados em PDF — vive concentrada em um único arquivo ([`content/dados.ts`](./content/dados.ts)). Já a vitrine de projetos se mantém viva sozinha: qualquer repositório público de [@Ryannzadas](https://github.com/Ryannzadas) marcado com o tópico **`portfolio`** entra automaticamente na home e no arquivo `/projetos`, trazendo capa, tecnologias e o **`README.md` completo renderizado dentro de um modal**.

---

## Sumário da edição: um passeio pelas 6 seções

<table>
  <tr>
    <td width="58%"><img src="./.github/readme/01-hero.webp" alt="Hero com tipografia em cascata e malha interativa em Canvas 2D" width="100%" /></td>
    <td valign="middle">
      <sub><code>SEÇÃO 00 · CAPA</code></sub>
      <h3>Tipografia cinética e malha de pontos</h3>
      O nome entra letra por letra em CSS puro (após o loader de primeira visita) enquanto o subtítulo alterna quatro funções em efeito máquina de escrever. Ao fundo, um <b>Canvas 2D</b> desenha uma grade de pontos que respira em ondas e se afasta suavemente do cursor.
    </td>
  </tr>
  <tr>
    <td valign="middle">
      <sub><code>SEÇÃO 01 · #sobre</code></sub>
      <h3>Leitura guiada pelo scroll e crachá <code>JR.</code></h3>
      O texto de apresentação acende palavra por palavra conforme você rola a página (<code>ScrollRevealText</code> via GSAP ScrollTrigger), acompanhado pelos contadores calculados automaticamente (certificados, horas de estudo e estágio atual) e pelo cartão <b>ID / 2026</b> com inclinação 3D.
    </td>
    <td width="58%"><img src="./.github/readme/02-sobre.webp" alt="Seção Sobre mim com texto revelado ao rolar e crachá JR." width="100%" /></td>
  </tr>
  <tr>
    <td width="58%"><img src="./.github/readme/03-projetos.webp" alt="Vitrine de projetos sincronizada com o GitHub" width="100%" /></td>
    <td valign="middle">
      <sub><code>SEÇÃO 02 · #projetos</code></sub>
      <h3>Vitrine viva ligada ao GitHub</h3>
      Os destaques vêm direto da API do GitHub com cache de 1 hora (<code>"use cache"</code>). Cada card tem inclinação 3D (<code>useTilt</code>), resolve sua própria capa (<i>social preview</i>, <code>preview.png</code> ou arte gerativa) e abre o README completo ao clicar.
    </td>
  </tr>
  <tr>
    <td valign="middle">
      <sub><code>SEÇÃO 03 · #habilidades</code></sub>
      <h3>Faixas em contrafluxo e matriz técnica</h3>
      Duas faixas <code>Marquee</code> correm em direções opostas alternando preenchimento sólido e contorno vazado, seguidas pela grade acessível dividida em quatro frentes: <b>01 Front-end</b>, <b>02 Linguagens &amp; Back-end</b>, <b>03 Ferramentas</b> e <b>04 Explorando</b>.
    </td>
    <td width="58%"><img src="./.github/readme/04-habilidades.webp" alt="Seção Habilidades com marquee duplo e grade de ferramentas" width="100%" /></td>
  </tr>
  <tr>
    <td width="58%"><img src="./.github/readme/05-trajetoria.webp" alt="Linha do tempo de experiência e formação" width="100%" /></td>
    <td valign="middle">
      <sub><code>SEÇÃO 04 · #trajetoria</code></sub>
      <h3>Linha do tempo viva e acervo de certificados</h3>
      Um traço vertical em SVG é desenhado na medida da rolagem, conectando o estágio de TI na <b>Secretaria de Saúde de Moreno</b> e o bacharelado em <b>Sistemas de Informação na UNIFACOL</b>, seguidos pelos 12 certificados em PDF.
    </td>
  </tr>
  <tr>
    <td valign="middle">
      <sub><code>SEÇÃO 05 · #contato</code></sub>
      <h3>Contato direto, cópia de e-mail e fuso local</h3>
      Um botão copia o e-mail com feedback imediato, ao lado do formulário validado com <code>react-hook-form</code> e integrado ao <b>Formspree</b> (com fallback automático para o app de e-mail). No rodapé, o relógio em tempo real de <code>America/Recife</code> e a assinatura monumental.
    </td>
    <td width="58%"><img src="./.github/readme/06-contato.webp" alt="Seção de contato e formulário" width="100%" /></td>
  </tr>
</table>

---

## Detalhes de interação e rotas

<table>
  <tr>
    <td width="50%" valign="top">
      <b>Modal com leitor de <code>README.md</code></b><br />
      Construído sobre <code>@radix-ui/react-dialog</code> + Framer Motion: pausa o Lenis, prende o foco no teclado e renderiza o Markdown real do repositório com GFM, HTML sanitizado e syntax highlighting.<br /><br />
      <img src="./.github/readme/07-modal-readme.webp" alt="Modal exibindo o README completo de um projeto" width="100%" />
    </td>
    <td width="50%" valign="top">
      <b>Arquivo <code>/projetos</code> com prévia flutuante</b><br />
      A rota dedicada lista todos os projetos do tópico <code>portfolio</code> como um índice editorial; no desktop, passar o mouse faz a capa flutuar presa ao cursor com física de mola.<br /><br />
      <img src="./.github/readme/08-arquivo-projetos.webp" alt="Página /projetos com lista editorial e prévia flutuante" width="100%" />
    </td>
  </tr>
  <tr>
    <td width="50%" valign="top">
      <b>Galeria de certificados em PDF</b><br />
      Os 12 certificados (DIO, Suzano, GFT, Impacta e UNIFACOL) ficam hospedados em <code>public/certificados/</code>, ordenados por data, com soma automática da carga horária.<br /><br />
      <img src="./.github/readme/09-certificados.webp" alt="Grade de certificados com link direto para os PDFs" width="100%" />
    </td>
    <td width="50%" valign="top">
      <b>Modo escuro (grafite) e modo claro (papel)</b><br />
      Alternância instantânea via <code>next-themes</code> entre o escuro (<code>#09090b</code> · violeta <code>#b07cff</code>) e o claro (<code>#f4f3ef</code> · violeta <code>#7c3aed</code>), atualizando o Canvas 2D por <code>MutationObserver</code>.<br /><br />
      <img src="./.github/readme/10-tema-claro.webp" alt="Hero do portfólio no tema claro" width="100%" />
    </td>
  </tr>
</table>

### No celular

Em telas de toque, o menu ganha uma gaveta animada em tela cheia com links numerados e redes sociais. Para preservar bateria e fluidez, os efeitos exclusivos de ponteiro (cursor customizado com rótulo contextual, tilt 3D, magnetismo e prévia flutuante) desligam automaticamente via `matchMedia("(hover: hover) and (pointer: fine)")`.

<p align="center"><img src="./.github/readme/11-celular.webp" alt="Portfólio no celular" width="90%" /></p>

---

## Bastidores e engenharia

| Subsistema | Como funciona |
|---|---|
| **Sincronização GitHub (REST + GraphQL)** | `lib/github.ts` busca os repositórios públicos de `Ryannzadas` filtrados pelo tópico `portfolio`, consulta linguagens, README bruto e, quando `GITHUB_TOKEN` está definido, usa a API GraphQL para buscar a `openGraphImageUrl` personalizada (*social preview*). Revalida a cada hora com `"use cache"` + `cacheLife("hours")`. |
| **Cascata de capas (3 níveis)** | Cada projeto tenta, na ordem: **1.** a *social preview* customizada do GitHub (exige `GITHUB_TOKEN`); **2.** um arquivo `preview.png` na raiz do branch padrão; **3.** um card gerativo (`ProjectCover`) com gradiente determinístico derivado do nome do repositório. |
| **Pipeline de Markdown seguro** | `components/projects/readme-content.tsx` só é baixado quando o visitante abre um modal (`next/dynamic`). Processa o README com `react-markdown`, `remark-gfm`, `rehype-raw`, `rehype-sanitize` e `rehype-highlight`, além de converter caminhos relativos de imagens e links para `raw.githubusercontent.com` e `github.com`. |
| **LCP no 1º frame & Loader CSS** | Um script inline no `<head>` (`jr-intro` no `sessionStorage`) exibe o loader em CSS puro apenas na primeira visita da sessão. O parágrafo principal do hero não espera JavaScript para pintar, mantendo o LCP imediato. |
| **Canvas 2D sob demanda (`HeroCanvas`)** | O loop `requestAnimationFrame` da grade de pontos só roda enquanto o mouse se move sobre o hero e para 1,8s após o último movimento (`IDLE_AFTER = 1800`) ou quando sai da viewport — custo zero de CPU em repouso. |
| **GSAP em tempo ocioso + Observer único** | `lib/use-idle-gsap.ts` registra os `ScrollTrigger`s dentro de `requestIdleCallback` depois da hidratação, e `RevealObserver` usa um único `IntersectionObserver` global para todos os elementos `[data-reveal]` da página. |
| **Acessibilidade e movimento reduzido** | Link *"Pular para o conteúdo"*, JSON-LD (`schema.org/Person`), imagem Open Graph gerada em `app/opengraph-image.tsx` e suporte integral a `prefers-reduced-motion: reduce` (desliga loader, Lenis, split text, tilt, marquee e reveals). |

---

## Mapa de arquivos

```text
portfolio/
├── app/
│   ├── layout.tsx              # fontes (Geist, Geist Mono, Space Grotesk), SEO, script do loader e providers
│   ├── page.tsx                # home com JSON-LD (schema.org/Person) e as 6 seções
│   ├── projetos/page.tsx       # rota /projetos com o índice editorial completo
│   ├── template.tsx            # transição suave entre rotas
│   ├── opengraph-image.tsx     # geração dinâmica do card Open Graph (1200×630)
│   ├── sitemap.ts & robots.ts  # indexação automática para buscadores
│   └── globals.css             # tokens dos temas claro/escuro, animações CSS, grain e reduced-motion
├── components/
│   ├── sections/               # hero, about, projects, skills, timeline e contact
│   ├── projects/               # card com tilt, modal com README, capa gerativa, arquivo e skeletons
│   ├── motion/                 # split-text, typewriter, reveal, magnetic, marquee, scroll-reveal e timeline-line
│   ├── effects/                # loader CSS, cursor customizado, hero-canvas e portrait-card (crachá JR.)
│   ├── layout/                 # navbar, mobile-menu, theme-toggle, local-time, back-to-top e footer
│   ├── contact/                # formulário (react-hook-form + Formspree) e botão copy-email
│   └── providers/              # Lenis sincronizado ao GSAP ScrollTrigger e next-themes
├── content/
│   └── dados.ts                # fonte única de conteúdo: perfil, redes, skills, trajetória e certificados
├── lib/
│   ├── github.ts               # integração GitHub REST + GraphQL com "use cache"
│   ├── markdown.ts             # resolução de URLs relativas e limpeza do primeiro parágrafo do README
│   ├── use-idle-gsap.ts        # inicialização preguiçosa do GSAP após a hidratação
│   └── use-tilt.ts             # hook de inclinação 3D e brilho radial (--rx, --ry, --gx, --gy)
└── public/
    ├── certificados/           # 12 certificados em PDF
    ├── noise.png               # textura leve de grão de filme (128×128)
    └── hydra-labs-selo-*.svg   # selos oficiais da Hydra Labs
```

---

## Como alimentar e editar o portfólio

### 1. Fazer um repositório aparecer em Projetos

1. No GitHub, abra o repositório → ícone de engrenagem ao lado de **About** → em **Topics**, adicione **`portfolio`**.
2. Preencha a **descrição** (se estiver vazia, o site extrai o primeiro parágrafo do `README.md`) e o campo **Website** (que vira o botão **Abrir demo**).
3. Para definir a capa do card, escolha uma das opções (em ordem de prioridade):
   - *Settings → Social preview* no GitHub (requer `GITHUB_TOKEN` configurado);
   - Um arquivo `preview.png` na raiz do branch padrão;
   - Sem imagem, o portfólio gera uma capa tipográfica exclusiva a partir do nome do projeto.

### 2. Atualizar textos, foto e certificados

Edite [`content/dados.ts`](./content/dados.ts):

- **Foto de perfil:** coloque a foto em `public/` (ex.: `public/joao.jpg`) e altere `photo: "/joao.jpg"` em `profile`. Enquanto `photo` for `null`, o site exibe o crachá gerativo `JR.`.
- **Certificados:** adicione o PDF em `public/certificados/` e inclua um novo objeto na lista `certificates` (a ordenação por data e a soma de horas acontecem sozinhas).

---

## Rodar localmente e publicar

**1. Pré-requisitos:** Node.js 20.9 ou mais novo (testado com Node 22).

**2. Clonar e instalar**

```bash
git clone https://github.com/Ryannzadas/portfolio.git
cd portfolio
npm install
```

**3. Subir o servidor de desenvolvimento**

```bash
cp .env.example .env.local   # opcional — veja os detalhes abaixo
npm run dev                  # http://localhost:3000
```

**4. Conferir lint e build de produção**

```bash
npm run lint
npm run build
npm start
```

<details>
<summary><b>Variáveis de ambiente</b> (<code>.env.local</code>)</summary>
<br />

| Variável | Obrigatória? | Para quê |
|---|---|---|
| `GITHUB_TOKEN` | Recomendada | Token *fine-grained* **somente leitura** (*Public repositories*). Eleva o limite da API do GitHub de **60 para 5.000 req/h** e habilita a busca da *social preview* personalizada via GraphQL. |
| `NEXT_PUBLIC_FORMSPREE_ID` | Para envio direto | ID do formulário no [Formspree](https://formspree.io) (trecho após `/f/` na URL). Sem ele, o envio abre o cliente de e-mail do visitante como fallback. |
| `NEXT_PUBLIC_SITE_URL` | Opcional | URL pública usada em SEO, sitemap e Open Graph. Na Vercel é detectada automaticamente via `VERCEL_PROJECT_PRODUCTION_URL`. |

Para criar o `GITHUB_TOKEN`: GitHub → *Settings* → *Developer settings* → *Personal access tokens* → *Fine-grained tokens* → *Repository access: Public repositories (read-only)*.

</details>

<details>
<summary><b>Deploy na Vercel</b> (painel ou CLI)</summary>
<br />

1. Importe o repositório em [vercel.com/new](https://vercel.com/new) (o preset do Next.js é detectado sozinho).
2. Em *Environment Variables*, configure `GITHUB_TOKEN` e `NEXT_PUBLIC_FORMSPREE_ID`.
3. Clique em **Deploy** — ou publique pela CLI:
   ```bash
   npm i -g vercel
   vercel
   vercel env add GITHUB_TOKEN
   vercel env add NEXT_PUBLIC_FORMSPREE_ID
   vercel --prod
   ```

</details>

---

<div align="center">

<a href="https://hydra-labs-studio.vercel.app">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="./public/hydra-labs-selo-escuro.svg" />
    <img src="./public/hydra-labs-selo-claro.svg" alt="Desenvolvido por Hydra Labs" height="28" />
  </picture>
</a>

</div>
