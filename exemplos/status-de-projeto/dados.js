// Exemplo fictício: acompanhamento de um projeto para o comitê.

window.DADOS = {
  titulo: "Novo sistema de atendimento: situação do projeto",
  periodo: "Novembro de 2026",
  responsavel: "Escritório de projetos",
  atualizadoEm: "30/11/2026",
  fonte: "cronograma e controle de pendências do projeto (dados fictícios)",
  decisao: {
    texto: "Adiar a entrada em operação de 14/12 para 11/01, para corrigir as pendências críticas e concluir o treinamento.",
    quem: "Comitê do projeto",
    ate: "04/12/2026"
  },
  indicadores: [
    { nome: "Avanço do projeto", valor: 62, formato: "percentual", meta: 70, anterior: 54, melhor: "maior" },
    { nome: "Custo acumulado", valor: 310000, formato: "moeda", meta: 325000, anterior: 262000, melhor: "menor" },
    { nome: "Pendências críticas", valor: 3, meta: 0, anterior: 5, melhor: "menor" },
    { nome: "Pessoas treinadas", valor: 140, meta: 180, anterior: 90, melhor: "maior" }
  ],
  secoes: [
    {
      tipo: "linha",
      titulo: "O atraso começou em julho e chegou a oito pontos",
      descricao: "Avanço acumulado do projeto, em %",
      formato: "percentual",
      periodos: ["jun", "jul", "ago", "set", "out", "nov"],
      series: [
        { nome: "Realizado", valores: [10, 20, 33, 45, 54, 62] },
        { nome: "Planejado", valores: [10, 22, 35, 48, 60, 70] }
      ]
    },
    {
      tipo: "barras",
      titulo: "Metade das pendências está na integração",
      descricao: "14 pendências abertas, por frente. As três críticas são de integração.",
      itens: [
        { nome: "Integração", valor: 7 },
        { nome: "Carga de dados", valor: 4 },
        { nome: "Treinamento", valor: 2 },
        { nome: "Relatórios", valor: 1 }
      ]
    },
    {
      tipo: "tabela",
      titulo: "As duas opções para o comitê",
      colunas: [{ nome: "Opção" }, { nome: "Entrada em operação" }, { nome: "Custo adicional", formato: "moeda" }, { nome: "Consequência" }],
      linhas: [
        ["Manter a data", "14/12/2026", 0, "Início com pendências críticas abertas e 40 pessoas sem treinamento"],
        ["Adiar (recomendada)", "11/01/2027", 18000, "Sistema atual mantido por mais quatro semanas"]
      ]
    },
    {
      tipo: "texto",
      titulo: "Próximos passos, se o adiamento for aprovado",
      itens: [
        "Integração: corrigir as três pendências críticas até 11/12.",
        "Treinamento: concluir as duas turmas restantes até 18/12.",
        "Operação: avisar as áreas sobre a nova data em 07/12."
      ]
    }
  ]
};
