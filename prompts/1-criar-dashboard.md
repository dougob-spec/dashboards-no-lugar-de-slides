# Criar o dashboard

Copie o pedido abaixo, preencha os campos entre colchetes e cole no final o conteúdo de `modelo/dados.js` e as suas informações.

```text
Preencha o arquivo dados.js de um dashboard. Use o modelo e as informações que colei no final.

Contexto
- Reunião ou público: [ex.: comitê mensal de despesas]
- Decisão que precisa sair da reunião: [ex.: aprovar a renegociação do contrato]
- Período: [ex.: novembro de 2026]

Regras
1. Escreva aqui na conversa o arquivo dados.js completo, em um único bloco de código. Não faça plano nem perguntas antes.
2. Mantenha os nomes dos campos do modelo. Os tipos de seção são: linha, barras, tabela e texto.
3. Use apenas números que estão nas informações. Não estime nem complete.
4. Se faltar o valor de um indicador, retire o indicador inteiro. Em série de linha, use null no período sem dado. Outro campo sem informação sai do arquivo. Liste tudo o que faltou em um comentário no início do arquivo.
5. Escreva números sem aspas, sem R$ e com ponto decimal. Percentual de 62% é 62.
6. Use de três a cinco indicadores e no máximo cinco seções.
7. O título de cada seção é a conclusão que os dados mostram. Não afirme causa que não esteja nas informações.
8. Se não houver decisão a tomar, apague o bloco decisao.

MODELO
[cole aqui o conteúdo de modelo/dados.js]

INFORMAÇÕES
[cole aqui sua tabela, anotações ou o texto dos slides]
```

Copie só o conteúdo do bloco de código para `dados.js`. Se a IA escrever algo antes ou depois, leia, mas deixe fora do arquivo.

## Partindo de uma apresentação pronta

Cole o texto dos slides em INFORMAÇÕES e acrescente às regras:

```text
9. As informações vieram de uma apresentação. Junte slides repetidos, descarte capa, agenda e agradecimento, e avise no comentário inicial quando dois slides trouxerem números diferentes para o mesmo item.
```

Gráficos colados como imagem costumam ser lidos com erro. Prefira copiar a tabela de origem.

## Se a página mostrar erro

Copie a lista que aparece na tela e envie à IA com este texto:

```text
A página apontou os erros abaixo. Corrija só esses pontos e devolva o dados.js completo.
[cole a lista]
```

Depois de criar, faça a [conferência](3-conferir-numeros.md).
