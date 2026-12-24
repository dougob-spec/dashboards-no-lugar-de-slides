# Dashboards no lugar de slides

Um modelo de página para levar números e decisões a uma reunião sem montar apresentação. A IA que você já usa preenche os dados; a página cuida dos gráficos, dos totais e do layout.

![Dashboard de exemplo com a decisão no topo, quatro indicadores e gráficos](imagens/exemplo.png)

Funciona com qualquer assistente de IA que aceite texto, ou sem IA nenhuma. Não há instalação, conta, servidor nem acesso à internet: são dois arquivos que abrem no navegador.

## Comece em três passos

1. [Baixe o ZIP](https://github.com/dougob-spec/dashboards-no-lugar-de-slides/releases/latest/download/dashboards-no-lugar-de-slides.zip), extraia tudo e abra `modelo/index.html` com dois cliques.
2. Copie o pedido de [prompts/1-criar-dashboard.md](prompts/1-criar-dashboard.md) para a sua IA, junto com o conteúdo de `modelo/dados.js` e as suas informações.
3. Substitua o conteúdo de `dados.js` pela resposta, salve e recarregue a página.

Antes de usar dados da empresa, confirme quais ferramentas de IA ela autoriza. Se houver dúvida, preencha o `dados.js` à mão: ele é um texto simples, com comentários.

## O que muda em relação aos slides

| Em uma apresentação | Aqui |
|---|---|
| A decisão aparece no último slide | A decisão abre a página |
| O título diz o assunto: "Despesas" | O título diz a conclusão: "Serviços explicam R$ 11 mil do desvio" |
| Todo mês, gráficos e formatação são refeitos | Só os dados mudam |
| O total é digitado | O total da tabela é calculado pela página |
| O detalhe vai para o anexo | O detalhe abre no mesmo lugar |

O slide continua melhor para contar uma história, ensinar um conceito ou falar para um auditório. Veja [quando usar cada um](guia/1-quando-usar.md).

## O que a página faz

- **Apresentar:** mostra um bloco por vez. Use as setas do teclado e Esc para sair.
- **Imprimir ou salvar em PDF:** remove os botões e ajusta para A4.
- **Salvar em um arquivo:** junta página e dados em um único HTML, para enviar ou arquivar.
- **Conferir os dados:** se faltar um valor ou um número vier como texto, a página diz o que corrigir.

Ela não se conecta a sistemas, não atualiza sozinha e não controla quem pode ver. Quem recebe o arquivo recebe todos os dados que estão nele.

## Conteúdo

| Pasta | O que tem |
|---|---|
| [modelo](modelo/) | A página e o arquivo de dados para copiar |
| [exemplos](exemplos/) | Status de projeto e resultado do mês, com dados fictícios |
| [prompts](prompts/) | Pedidos para criar, atualizar e conferir |
| [guia](guia/) | Quando usar, como escolher indicadores, formato dos dados e como compartilhar |

## Mudar as cores

As cores ficam no início de `modelo/index.html`, no primeiro bloco `:root`. O segundo bloco vale para quem usa o computador em modo escuro.

## Contribuições e licença

Sugestões são bem-vindas: veja [CONTRIBUTING.md](CONTRIBUTING.md). Uso livre, inclusive comercial, pela [licença MIT](LICENSE).
