[English](architecture.md) | **Português**

# Arquitetura

O portfólio é um site estático. O Astro renderiza cada página em HTML no momento do build e o GitHub Pages serve os arquivos. Não há backend, banco de dados, autenticação nem analytics. O único JavaScript enviado ao navegador são dois scripts inline pequenos para o tema.

## Contexto do sistema

```mermaid
flowchart TD
  subgraph Repo["Repositório"]
    Data["src/data/site.ts (links, ids, stacks, datas)"]
    Dicts["src/i18n/en.ts, pt.ts, es.ts (todo o texto)"]
    Types["src/i18n/types.ts (interface Dict)"]
    Pages["src/pages: [...lang]/index, archive, work/[slug], 404"]
    Layout["src/layouts/Base.astro"]
    Comps["src/components: Shot, Photo"]
    Assets["src/assets: retrato, capturas, eventos"]
    CSS["src/styles/global.css"]
  end

  subgraph CI["GitHub Actions (deploy.yml)"]
    Check["astro check"]
    Build["astro build + processamento de imagens com sharp"]
    Deploy["actions/deploy-pages"]
  end

  Host["GitHub Pages: paulpessoa.github.io"]
  Browser["Navegador do visitante"]
  LS[("localStorage: theme")]
  Ext["Links externos: sites dos produtos, Chrome Web Store, LinkedIn, GitHub"]

  Types --> Dicts
  Data --> Pages
  Dicts --> Pages
  Layout --> Pages
  Comps --> Pages
  Assets --> Comps
  CSS --> Layout
  Pages --> Check --> Build --> Deploy --> Host --> Browser
  Browser --> LS
  Browser --> Ext
```

### Rotas

O `astro.config.mjs` define `defaultLocale: 'en'`, `locales: ['en', 'pt', 'es']` e `prefixDefaultLocale: false`. As páginas ficam sob um parâmetro rest, `src/pages/[...lang]/`. O `staticLangs()` em `src/i18n/index.ts` devolve `lang: undefined` para o inglês (servido na raiz) e `pt` / `es` para os outros. O `path(lang, sub)` monta toda URL interna com barra no final, de acordo com `trailingSlash: 'always'`.

| Página | Inglês | Português | Espanhol |
|---|---|---|---|
| Home | `/` | `/pt/` | `/es/` |
| Arquivo | `/archive/` | `/pt/archive/` | `/es/archive/` |
| Estudo de caso | `/work/menvo/`, `/work/tanatv/` | `/pt/work/...` | `/es/work/...` |
| Não encontrada | `/404.html` (todos os idiomas numa página) | | |

## Principais fluxos do usuário

### 1. Recrutador passa os olhos na home

```mermaid
flowchart TD
  A["Abre paulpessoa.github.io"] --> B["Hero: cargo, anos, proposta, provas, local e idiomas"]
  B --> C{"E agora?"}
  C -->|"Ver trabalhos selecionados"| D["Seção Work: MENVO e TanaTV"]
  D --> E["Lê o estudo de caso"]
  E --> F["Abre o produto no ar"]
  C -->|"Rola a página"| G["Linha do tempo de experiência"]
  G --> H["Produtos: links de código e produto"]
  H --> I["Hackathons e mentoria"]
  I --> J["How I work: princípios, stack, formação"]
  C -->|"Contato"| K["Botões LinkedIn ou GitHub no hero ou no rodapé"]
  J --> K
```

### 2. Trocar de idioma

```mermaid
flowchart TD
  A["Visitante em work/menvo"] --> B["Clica em PT no seletor de idioma"]
  B --> C["Link montado com path('pt', 'work/menvo')"]
  C --> D["Página pt/work/menvo: mesma página, dicionário em português"]
  D --> E["html lang vira pt-BR, alternativas hreflang apontam para os outros dois"]
```

Na página 404 o seletor leva para a home de cada idioma, já que não existe página equivalente.

### 3. Navegar pelo arquivo

```mermaid
flowchart TD
  A["Seção de comunidade"] --> B["Arquivo completo de eventos e programas"]
  B --> C["Página do arquivo: tabela montada com ids e datas do site.ts"]
  C --> D{"Largura da tela"}
  D -->|"760px ou mais"| E["Tabela de cinco colunas"]
  D -->|"759px ou menos"| F["Cada linha vira um cartão, rótulos vindos de data-label"]
  C --> G["Volta para a home, âncora da comunidade"]
```

## Sequência de build e deploy

```mermaid
sequenceDiagram
  actor Dev as Paul
  participant GH as GitHub (main)
  participant GA as GitHub Actions
  participant WA as withastro/action
  participant AC as astro check
  participant AB as astro build
  participant GP as GitHub Pages

  Dev->>GH: git push (ou workflow_dispatch)
  GH->>GA: roda deploy.yml (pages: write, id-token: write)
  GA->>WA: job de build, Node 24
  WA->>WA: instala dependências
  WA->>AC: npm run build
  AC->>AC: checa tipos das páginas e de cada Dict
  alt falta uma chave num dicionário ou uma captura de tela
    AC-->>GA: build falha, nada é publicado
  else tudo certo
    AC->>AB: astro build
    AB->>AB: getStaticPaths para en, pt, es
    AB->>AB: renderiza HTML, otimiza imagens para WebP
    AB-->>WA: dist/
    WA-->>GA: envia artefato do Pages
    GA->>GP: job de deploy: actions/deploy-pages
    GP-->>Dev: page_url no ambiente github-pages
  end
```

Uma captura de tela faltando quebra durante a renderização: o `Shot.astro` lança `Missing screenshot: src/assets/shots/<name>.png`.

## Estado do tema

```mermaid
stateDiagram-v2
  [*] --> Sistema: sem tema salvo
  [*] --> Claro: localStorage theme é light
  [*] --> Escuro: localStorage theme é dark
  Sistema --> Escuro: alterna com o SO no claro
  Sistema --> Claro: alterna com o SO no escuro
  Claro --> Escuro: alterna
  Escuro --> Claro: alterna
```

Um script inline no `<head>` aplica o tema salvo como `data-theme` no `<html>` antes da primeira pintura. Sem valor salvo, `color-scheme: light dark` e `light-dark()` no CSS seguem o sistema operacional. O botão de tema é renderizado com `hidden` e só aparece pelo segundo script inline, então quem está sem JavaScript não vê um botão que não faz nada.

## Modelo de conteúdo

Texto e fatos são separados de propósito: `src/data/site.ts` guarda o que não muda com o idioma (ids, URLs, stacks, datas) e cada dicionário guarda o que muda. A interface `Dict` em `src/i18n/types.ts` usa `Record<Id, ...>` em toda coleção, então cada idioma precisa ter uma entrada para cada id.

```mermaid
erDiagram
  DICT ||--|{ CASE_TEXT : "cases (Record por CaseId)"
  DICT ||--|{ PRODUCT_TEXT : "products.items (Record por ProductId)"
  DICT ||--|{ HACKATHON_TEXT : "community.hackathons"
  DICT ||--|{ MENTORING_TEXT : "community.mentoring"
  DICT ||--|{ ARCHIVE_ROW : "archive.rows (Record por ArchiveId)"
  DICT ||--|{ PROGRAM_TEXT : "archive.programs"
  CASE_META ||--|| CASE_TEXT : "mesmo id"
  PRODUCT_META ||--|| PRODUCT_TEXT : "mesmo id"
  ARCHIVE_ENTRY ||--|| ARCHIVE_ROW : "mesmo id"

  DICT {
    string lang "en, pt ou es"
  }
  CASE_META {
    string id "menvo ou tanatv"
    string live "URL opcional"
    boolean privateCode
    string_array stack
  }
  CASE_TEXT {
    string title
    string kicker
    string summary
    string status
    object_array facts
    object_array sections
    string_array captions
  }
  PRODUCT_META {
    string id "ex.: estagionauta, elm327"
    string repo "opcional"
    string live "opcional"
    string shot "nome opcional da captura"
    string_array stack
  }
  PRODUCT_TEXT {
    string name
    string line
    string status
    string alt
  }
  ARCHIVE_ENTRY {
    string id
    string date "ex.: 11/2026"
  }
  ARCHIVE_ROW {
    string event
    string role
    string project "opcional"
    string result "opcional"
  }
  HACKATHON_TEXT {
    string name
    string date
    string built
    string role
    string result
  }
  MENTORING_TEXT {
    string name
    string period
    string text
  }
  PROGRAM_TEXT {
    string period
    string program
    string role
  }
```

## Principais decisões técnicas e trade-offs

- **Astro estático, sem framework de UI.** As páginas são templates `.astro` renderizados no build. O visitante baixa HTML e um CSS; o único código no cliente são dois scripts inline do tema. O trade-off: qualquer mudança exige rebuild e deploy, o que é aceitável para um portfólio.
- **Dicionários tipados em vez de biblioteca de i18n ou CMS.** O `Dict` em `types.ts` é o contrato, e o `npm run build` roda `astro check` antes, então uma tradução faltando é erro de build. Mudar texto exige editar TypeScript, e os três arquivos (cerca de 200 linhas cada) precisam ser mantidos em sincronia à mão.
- **Fatos separados do texto.** O `site.ts` guarda URLs, stacks e datas num só lugar, então um link ou data não diverge entre idiomas. O custo é que um item fica espalhado em dois ou mais arquivos.
- **Inglês na raiz, prefixo para os outros.** URLs curtas para o público padrão (`prefixDefaultLocale: false`) via rota rest `[...lang]`. Exige o pequeno helper `staticLangs()` para mapear o inglês para `undefined`.
- **Falha alta para capturas, silêncio para fotos.** O `Shot.astro` lança erro quando falta o PNG, porque um card de produto sem imagem é bug. O `Photo.astro` não renderiza nada, então fotos de eventos podem entrar depois sem mexer no código.
- **`light-dark()` no CSS para o tema.** Cada token é declarado uma vez com os dois valores, e o `data-theme` sobrescreve o `color-scheme`. Navegadores antigos sem suporte a `light-dark()` não recebem as cores desses tokens.
- **Melhoria progressiva no botão de tema.** Escondido por padrão, revelado por script; o tema é lido antes da pintura para evitar flash.
- **SEO estático no layout.** Canonical, `hreflang` (com `x-default`), Open Graph e Twitter são gerados por página no `Base.astro`. Os caminhos das imagens OG por idioma (`/og-en.png` etc.) são referenciados, mas os arquivos ainda não estão em `public/`.
- **GitHub Pages pela action oficial do Astro.** Sem servidor e sem segredos além das permissões de Pages do próprio workflow.
