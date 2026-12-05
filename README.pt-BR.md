[English](README.md) | **Português**

# paulpessoa.github.io

Portfólio do Paul Pessoa: site estático, rápido e trilíngue (inglês, português e espanhol), com estudos de caso, produtos paralelos, experiência, hackathons e mentoria, feito com Astro e publicado no GitHub Pages.

![Astro](https://img.shields.io/badge/Astro-7-BC52EE?logo=astro&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-strict-3178C6?logo=typescript&logoColor=white)
![Node](https://img.shields.io/badge/Node-%E2%89%A522.12-339933?logo=nodedotjs&logoColor=white)
![GitHub Pages](https://img.shields.io/badge/deploy-GitHub%20Pages-222222?logo=github&logoColor=white)

**Site no ar:** https://paulpessoa.github.io

## Sobre / Problema

Um portfólio precisa funcionar para recrutadores e engenheiros de países diferentes, carregar rápido em qualquer conexão e ser honesto: cada afirmação deve ter fonte. Este site é HTML estático gerado pelo Astro, sem framework no cliente e sem rastreamento. Todo o texto fica em dicionários tipados, um por idioma, então uma tradução faltando quebra o build em vez de publicar uma página traduzida pela metade.

## Funcionalidades

- **Três idiomas, um conjunto de páginas.** Inglês em `/`, português em `/pt/`, espanhol em `/es/`. O seletor de idioma mantém você na mesma página, e toda página declara as alternativas `hreflang` e o `x-default`.
- **Home** com apresentação e provas, trabalhos selecionados, linha do tempo de experiência, produtos paralelos, hackathons e mentoria, e "How I work".
- **Estudos de caso** em `/work/menvo/` e `/work/tanatv/` com fatos, decisões e trade-offs, e capturas de tela.
- **Arquivo** em `/archive/`: tabela de eventos e programas voluntários que vira cartões empilhados em telas pequenas.
- **404 multilíngue** com a mensagem nos três idiomas.
- **Tema claro e escuro.** Segue o sistema por padrão via `light-dark()` no CSS; um botão guarda a escolha no `localStorage`. O botão fica escondido até o JavaScript rodar.
- **Imagens otimizadas.** Capturas de tela e o retrato passam pelo `astro:assets` e saem em WebP responsivo. Captura faltando quebra o build; foto de evento faltando simplesmente não aparece.
- **SEO básico.** URLs canônicas, tags Open Graph e Twitter card, `robots.txt`.
- **Acessibilidade básica.** Link para pular ao conteúdo, foco visível, `aria-current` no idioma ativo, contexto extra em links só para leitores de tela, tabelas semânticas com `scope`.
- **Sem rastreamento.** Nenhum script de analytics.

## Stack

| Camada | Tecnologia | Por quê |
|---|---|---|
| Framework | [Astro 7](https://astro.build) (saída estática) | HTML no build, zero JavaScript por padrão, roteamento de i18n e pipeline de imagens nativos |
| Linguagem | TypeScript (`astro/tsconfigs/strict`) | Dicionários e dados tipados; `astro check` pega chaves faltando |
| Estilo | Um CSS global com custom properties e `light-dark()` | Pequeno, sem framework, modo escuro sem regras duplicadas |
| Imagens | `astro:assets` (sharp) | `srcset` responsivo, saída WebP, largura e altura definidas para evitar layout shift |
| Conteúdo | `src/i18n/*.ts` + `src/data/site.ts` | Texto por idioma separado dos fatos que não dependem de idioma (links, stacks, datas) |
| CI/CD | GitHub Actions (`withastro/action@v5`, Node 24) + `actions/deploy-pages@v4` | Build e deploy a cada push na `main` |
| Hospedagem | GitHub Pages | Hospedagem estática gratuita no domínio de usuário |

## Arquitetura

```mermaid
flowchart LR
  Content["src/i18n (en, pt, es) + src/data/site.ts"] --> Build["astro check + astro build"]
  Assets["src/assets (retrato, capturas)"] --> Build
  Build --> Dist["dist: HTML, CSS e WebP estáticos"]
  Dist --> Actions["GitHub Actions"]
  Actions --> Pages["GitHub Pages"]
  Pages --> Visitor["Navegador do visitante"]
  Visitor --> External["Sites dos produtos, LinkedIn, GitHub"]
```

Detalhes, fluxos do usuário e modelo de conteúdo em [docs/architecture.pt-BR.md](docs/architecture.pt-BR.md).

## Como rodar

### Pré-requisitos

- Node.js `>= 22.12.0` (do `engines` no `package.json`; o CI usa Node 24)
- npm

### Instalar e rodar

```bash
git clone https://github.com/paulpessoa/paulpessoa.github.io.git
cd paulpessoa.github.io
npm ci
npm run dev       # servidor de desenvolvimento do Astro
```

### Variáveis de ambiente

Nenhuma. O site não tem configuração em runtime; a URL pública fica em `astro.config.mjs` (`site`).

### Build e preview

```bash
npm run build     # astro check (tipos + dicionários) && astro build -> dist/
npm run preview   # serve o dist/ em http://localhost:4600
```

### Testes

Não há suíte de testes. O `astro check` no build é a rede de segurança: ele checa os tipos de todas as páginas e falha se algum arquivo de idioma não tiver uma chave exigida por `src/i18n/types.ts`.

### Deploy

Um push na `main` dispara `.github/workflows/deploy.yml`, que faz o build com `withastro/action` e publica com `actions/deploy-pages`. Também dá para rodar manualmente (`workflow_dispatch`).

## Estrutura do projeto

```
.
├── astro.config.mjs          # URL do site, i18n (en padrão, pt, es), barra no final das URLs
├── public/                   # favicon.svg, robots.txt (copiados como estão)
├── src/
│   ├── pages/
│   │   ├── [...lang]/        # index, archive, work/[slug]; en na raiz, pt e es com prefixo
│   │   └── 404.astro         # um 404 nos três idiomas
│   ├── layouts/Base.astro    # <head> (SEO, hreflang, OG), cabeçalho, seletor de idioma, tema, rodapé
│   ├── components/           # Shot (capturas de tela), Photo (fotos opcionais de eventos)
│   ├── i18n/                 # types.ts (Dict), en.ts, pt.ts, es.ts, helpers (path, staticLangs)
│   ├── data/site.ts          # links, metadados de casos e produtos, stacks, datas do arquivo
│   ├── assets/               # retrato, capturas dos produtos, events/ (fotos entram aqui)
│   └── styles/global.css     # tokens e todos os estilos
└── .github/workflows/deploy.yml
```

### Adicionando conteúdo

- **Texto** vai nos três arquivos de `src/i18n/`. O `npm run build` falha até todos os idiomas terem a chave.
- **Um produto novo** precisa de um id em `productIds` e uma entrada em `products` (`src/data/site.ts`), um texto em cada dicionário e, se tiver `shot`, um PNG em `src/assets/shots/`.
- **Fotos de eventos** vão em `src/assets/events/` com o nome listado em `hackathonPhotos` / `mentoringPhotos`; aparecem automaticamente.

## Documentação

- [Arquitetura](docs/architecture.pt-BR.md): contexto do sistema, fluxos do usuário, sequência de build e deploy, modelo de conteúdo, decisões.
- [Design system](docs/design-system.pt-BR.md): tokens de cor, tipografia, layout, componentes, acessibilidade.

## Roadmap

- Fotos de eventos e mentoria: os espaços já estão ligados (`Photo.astro`, `hackathonPhotos`, `mentoringPhotos`), mas `src/assets/events/` ainda está vazio.
- Imagens de Open Graph: o `Base.astro` aponta para `/og-en.png`, `/og-pt.png` e `/og-es.png`, que ainda não estão em `public/`.

## Licença

Este repositório ainda não tem arquivo de licença.

## Autor

**Paul Pessoa**, Frontend Engineer, Brasil

- GitHub: [@paulpessoa](https://github.com/paulpessoa)
- LinkedIn: [paulmspessoa](https://linkedin.com/in/paulmspessoa)
