// Exemplo fictício: despesas do mês para a reunião de resultado.

window.DADOS = {
  titulo: "Despesas administrativas de novembro",
  periodo: "Novembro de 2026",
  responsavel: "Controladoria",
  atualizadoEm: "03/12/2026",
  fonte: "base de lançamentos do mês (dados fictícios)",
  decisao: {
    texto: "Autorizar a renegociação do contrato de manutenção, principal causa do desvio do mês.",
    quem: "Diretoria administrativa",
    ate: "11/12/2026"
  },
  indicadores: [
    { nome: "Despesa do mês", valor: 412000, formato: "moeda", meta: 400000, anterior: 405000, melhor: "menor" },
    { nome: "Acumulado de junho a novembro", valor: 2406000, formato: "moeda", meta: 2400000, melhor: "menor" },
    { nome: "Notas sem pedido de compra", valor: 7, meta: 5, anterior: 12, melhor: "menor" }
  ],
  secoes: [
    {
      tipo: "linha",
      titulo: "A despesa passou do orçado em três dos últimos quatro meses",
      descricao: "Despesa por mês, comparada ao orçado mensal",
      formato: "moeda",
      periodos: ["jun", "jul", "ago", "set", "out", "nov"],
      series: [{ nome: "Realizado", valores: [391000, 398000, 404000, 396000, 405000, 412000] }],
      meta: 400000,
      nomeMeta: "Orçado"
    },
    {
      tipo: "tabela",
      titulo: "Serviços explicam R$ 11 mil do desvio de R$ 12 mil",
      descricao: "Os desvios das outras categorias quase se compensam",
      colunas: [
        { nome: "Categoria" },
        { nome: "Orçado", formato: "moeda", somar: true },
        { nome: "Realizado", formato: "moeda", somar: true },
        { nome: "Diferença", formato: "moeda", somar: true }
      ],
      linhas: [
        ["Pessoal", 210000, 212000, 2000],
        ["Serviços", 90000, 101000, 11000],
        ["Viagens", 40000, 38000, -2000],
        ["Material", 35000, 34000, -1000],
        ["Outros", 25000, 27000, 2000]
      ]
    },
    {
      tipo: "barras",
      titulo: "Manutenção é o maior gasto dentro de serviços",
      descricao: "R$ 101 mil em serviços, por tipo de contrato",
      formato: "moeda",
      itens: [
        { nome: "Manutenção", valor: 46000 },
        { nome: "Limpeza", valor: 28000 },
        { nome: "Consultoria", valor: 17000 },
        { nome: "Transporte", valor: 10000 }
      ],
      nota: "Causa confirmada com a área: três chamados de urgência, fora da franquia do contrato."
    }
  ]
};
