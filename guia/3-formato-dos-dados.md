# Formato do dados.js

Todos os campos do dashboard ficam em `window.DADOS`. Só `titulo` é obrigatório.

## Campos gerais

| Campo | Conteúdo |
|---|---|
| `titulo`, `periodo`, `responsavel`, `atualizadoEm`, `fonte` | Textos do topo e do rodapé |
| `moeda` | Código da moeda. O padrão é `"BRL"` |
| `decisao` | `texto`, `quem`, `ate` e, se quiser trocar o rótulo "Decisão necessária", `rotulo` |
| `indicadores` | Lista de cartões do topo |
| `secoes` | Lista de blocos, na ordem em que aparecem |

## Indicador

| Campo | Conteúdo |
|---|---|
| `nome`, `valor` | Obrigatórios. `valor` é número |
| `formato` | `"numero"` (padrão), `"moeda"` ou `"percentual"` |
| `unidade`, `casas` | Texto após o número e quantidade de casas decimais |
| `meta` | Compara e mostra "Na meta" ou "Fora da meta" |
| `melhor` | `"maior"` ou `"menor"`. Obrigatório quando há `meta` |
| `anterior` | Valor do período anterior |

## Seções

Todas aceitam `titulo`, `descricao` e `nota`. Linha e barras também aceitam `formato`, `unidade` e `casas`.

| `tipo` | Campos |
|---|---|
| `"linha"` | `periodos`, `series` (até três, com `nome` e `valores`), `meta` e `nomeMeta` |
| `"barras"` | `itens`, com `nome` e `valor` igual ou maior que zero |
| `"tabela"` | `colunas` (`nome`, `formato`, `somar`) e `linhas` |
| `"texto"` | `itens`, uma lista de frases |

Em uma série, use `null` no período sem dado. Coluna com `somar: true` ganha total calculado pela página; não some percentuais.

## Erros comuns

- Vírgula decimal: `5,5` quebra o arquivo. O certo é `5.5`.
- Separador de milhar: `1.200` vira 1,2. O certo é `1200`.
- Falta de vírgula entre dois itens.
- Aspas curvas, trazidas de editor de texto. Use aspas retas e edite no Bloco de Notas ou similar.
