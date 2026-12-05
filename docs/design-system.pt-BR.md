[English](design-system.md) | **Português**

# Design system

Todo o estilo fica em `src/styles/global.css`: algumas custom properties de CSS, padrões dos elementos e pequenos componentes por classe. Não há framework de CSS nem biblioteca de componentes. O visual é discreto e editorial: fundos off-white quentes ou quase pretos, um único acento azul-petróleo, fontes do sistema e bordas finas em vez de sombras pesadas.

## Tokens de cor

Cada token é declarado uma vez com `light-dark(claro, escuro)` no `:root`. `color-scheme: light dark` segue o sistema operacional; `:root[data-theme="light"|"dark"]` força um dos lados.

| Token | Claro | Escuro | Uso |
|---|---|---|---|
| `--bg` | `#fbfaf8` | `#101215` | Fundo da página, cabeçalho fixo |
| `--band` | `#f1efea` | `#16191e` | Seções alternadas de largura total (`.band`): Work, Products, About |
| `--surface` | `#ffffff` | `#1c2027` | Cards, botões, tags, molduras de captura, skip link |
| `--text` | `#181b20` | `#e9eaec` | Texto, títulos, nome no cabeçalho |
| `--muted` | `#51585f` | `#a9b0b9` | Texto secundário, links do menu, rótulos, legendas |
| `--line` | `#dedad2` | `#2d333c` | Bordas, divisores, linhas de tabela |
| `--accent` | `#14566b` | `#7cc7dc` | Links, botão principal, idioma ativo, anel de foco, kickers, anos, filete da mentoria |
| `--on-accent` | `#ffffff` | `#0c1a20` | Texto sobre fundo `--accent` |

Cores fixas fora dos tokens:

| Valor | Onde |
|---|---|
| `#12161c` (fundo), `#d6dde6` (texto), `#8fd3e6` (legenda), `#7f8b99` (prompt) | Card `.terminal` que lista as ferramentas do servidor MCP (igual nos dois temas) |
| `#14566b` + `#fff` | `public/favicon.svg` (monograma "PP") |

## Tipografia

- **Pilha de fontes:** `"Segoe UI Variable Text", "Segoe UI", system-ui, -apple-system, Roboto, "Helvetica Neue", Arial, sans-serif`. Nenhuma fonte web é carregada.
- **Monoespaçada (card terminal):** `ui-monospace, "Cascadia Mono", Consolas, monospace`.
- **Corpo:** `1.0625rem` (17 px), altura de linha `1.6`.
- **Títulos:** altura de linha `1.2`, espaçamento `-0.015em`, `text-wrap: balance`.

| Elemento / classe | Tamanho |
|---|---|
| `h1` | `clamp(2.1rem, 5vw, 3.4rem)` |
| `h2` | `clamp(1.5rem, 3vw, 2.1rem)` |
| `h3` | `1.3rem` |
| `h4` | `1.05rem` |
| `.role` | `clamp(1.2rem, 2.4vw, 1.5rem)`, peso 600 |
| `.value` | `1.15rem` (`1.05rem` em telas pequenas), cor `--muted` |
| `.small`, `.status`, `.period` | `0.9rem` |
| Rótulos `dt` | `0.8rem`, peso 700, caixa alta, espaçamento `0.06em` |
| `.tags li` | `0.8rem` |

Datas usam `font-variant-numeric: tabular-nums`.

## Espaçamento, raios e sombras

- **Container:** `.wrap` é `min(1100px, 100% - 2.5rem)` centralizado. Páginas de caso e de arquivo estreitam para `960px`.
- **Ritmo vertical:** seções com `4rem` de padding; hero `3.5rem`; casos `2.25rem`.
- **Gaps:** em geral `1.5rem` nas grades, `0.75rem` entre botões, `0.4rem` entre tags.
- **Raios:** `--radius: 10px` (botões, molduras de captura, grade de fatos); `14px` em cards e caixas de evento; `16px` no retrato; `8px` nas fotos; `24px` na moldura de celular; `999px` nas pílulas (seletor de idioma, botão de tema, tags).
- **Sombras:** nenhuma. A profundidade vem do `--surface` contra `--bg`/`--band` e das bordas de 1 px em `--line`.

## Breakpoints

Todos são media queries `max-width` no `global.css`:

| Breakpoint | O que muda |
|---|---|
| `859px` | Menu de seções some; estudos de caso viram uma coluna |
| `799px` | Hero vira uma coluna; retrato vira um círculo de 96 px acima do texto; provas empilham |
| `759px` | Eventos e as colunas de "How I work" empilham; a tabela do arquivo vira cartões usando `data-label` |
| `699px` | Período da linha do tempo sobe para cima do cargo; grade de fatos e galeria mista viram uma coluna |

Grades como `.cards`, `.mentoring` e `.principles` usam `auto-fill`/`auto-fit` com `minmax(min(100%, N), 1fr)` e não precisam de breakpoint.

## Modo escuro

- Padrão: segue `prefers-color-scheme` via `color-scheme: light dark`.
- Sobrescrita: o botão do cabeçalho alterna `data-theme` no `<html>` e grava `light` ou `dark` no `localStorage` com a chave `theme`.
- Sem flash: um script inline no `<head>` aplica o valor salvo antes do body renderizar.
- `<meta name="color-scheme" content="light dark">` deixa o navegador estilizar controles e barras de rolagem.

## Iconografia

- **Favicon:** monograma SVG "PP", branco sobre `#14566b`, quadrado arredondado.
- **Botão de tema:** um SVG inline, círculo com a metade direita preenchida (`currentColor`).
- **Setas:** o caractere `←` nos links de "Voltar".
- Sem biblioteca de ícones.

## Componentes principais

| Componente | Classe(s) | Variantes / notas |
|---|---|---|
| Cabeçalho | `.top`, `.brand`, `.sections`, `.tools` | Fixo no topo; âncoras de seção somem abaixo de 860 px |
| Seletor de idioma | `.langs` | Grupo em pílula; idioma ativo com fundo `--accent` e `aria-current` |
| Botão de tema | `.theme` | Botão redondo de 36 px, escondido até o JS rodar |
| Botão | `.btn` | Padrão (superfície + borda, borda `--accent` no hover) e `.primary` (preenchido com `--accent`) |
| Link de texto | `.textlink` | Peso 600 |
| Hero | `.hero`, `.role`, `.years`, `.value`, `.portrait` | Duas colunas com retrato de 300 px; uma coluna abaixo de 800 px |
| Provas | `.proofs` | Três colunas separadas por filetes verticais, empilhadas no mobile |
| Disponibilidade | `.availability` | Pares `dt`/`dd` em linha |
| Captura de tela | `.shot` (`Shot.astro`) | Moldura padrão e `.phone` (260 px, raio 24 px, borda 6 px) |
| Chamada de caso | `.case`, `.case-media`, `.kicker`, `.status` | Imagem e texto alternam de lado nos itens pares |
| Tags | `.tags` | Pílulas com texto `--muted` |
| Linha do tempo | `.timeline`, `.period`, `.org`, `.points` | Coluna do período com `11rem` no desktop |
| Card de produto | `.cards`, `.card`, `.card-body`, `.card-links` | Com captura, ou com o painel `.terminal` quando não há captura |
| Caixa de evento | `.events`, `.event` | Foto opcional (`Photo.astro`) e um `dl` com problema, o que foi feito, papel, resultado |
| Lista de mentoria | `.mentoring` | Filete `--accent` no topo de cada item |
| Princípios | `.principles` | Cards de superfície |
| Grade de fatos | `.facts` | Grade de duas colunas com gaps de 1 px em `--line` |
| Galeria | `.gallery`, `.gallery.mixed` | O layout misto junta uma captura desktop com uma de celular |
| Tabela do arquivo | `.archive`, `.date` | Vira cartões abaixo de 760 px |
| Skip link | `.skip` | Fora da tela até receber foco |
| Texto para leitor de tela | `.sr` | Escondido visualmente |
| Rodapé | `.foot` | Título de contato, botões LinkedIn e GitHub, nota |

O `global.css` também tem `.node`, `.link`, `.down` e uma regra `@container` vazia que nenhuma página usa hoje.

## Notas de acessibilidade

- **Contraste (calculado a partir dos tokens):** `--text` sobre `--bg` 16,6:1 no claro / 15,6:1 no escuro; `--muted` sobre `--bg` 6,9:1 / 8,6:1, e sobre `--band` 6,3:1 / 8,0:1; `--accent` sobre `--bg` 7,8:1 / 9,9:1; `--on-accent` sobre `--accent` 8,2:1 / 9,3:1. Todos passam no WCAG AA, a maioria no AAA.
- **Foco:** `:focus-visible` desenha um contorno de 3 px em `--accent` com 3 px de afastamento.
- **Skip link** para `#content`, e `scroll-padding-top: 5rem` para as âncoras não ficarem escondidas sob o cabeçalho fixo.
- **Idioma:** `<html lang>` é `en`, `pt-BR` ou `es`; cada link de idioma tem `lang` e `hreflang`; a página 404 envolve cada bloco de idioma no seu próprio `lang`.
- **Links:** links repetidos como "Code", "Open" e "Read the case study" ganham um sufixo escondido com o nome do produto. O link da imagem em cada chamada de caso duplica o botão, então fica com `aria-hidden` e `tabindex="-1"`.
- **Imagens:** o texto alternativo vem dos dicionários em cada idioma; o card terminal é `role="img"` com `aria-label`.
- **Tabelas:** `th scope="col"` e `scope="row"`; no mobile a linha de cabeçalho é escondida visualmente e cada célula mostra seu rótulo via `data-label`.
- **Movimento:** não há animações nem transições.
- **Lacuna:** o botão de tema tem `aria-label`, mas não expõe o estado (por exemplo com `aria-pressed`).

## Voz e tom

Pelos dicionários: primeira pessoa, linguagem simples e factual, frases curtas, sem superlativos. As afirmações vêm com fonte ou data ("Quality, 12/2026: 3,832 tests in 499 suites passing on a local run"), e um dos princípios declarados é "Measure, then claim" (medir, depois afirmar). O texto em inglês usa grafia britânica ("internationalisation", "programme", "organisations"). O rodapé resume: "Static site built with Astro. No tracking."
