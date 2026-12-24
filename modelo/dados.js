// Este é o único arquivo que você altera. Os valores abaixo são fictícios.
// Números: sem aspas, sem R$ e com ponto decimal. Exemplo: 1234.5
// Formatos: "numero", "moeda" ou "percentual" (62 aparece como 62%).

window.DADOS = {
  titulo: "Título do dashboard",
  periodo: "Novembro de 2026",
  responsavel: "Nome da área",
  atualizadoEm: "01/12/2026",
  fonte: "de onde vieram os números",

  // O que a reunião precisa decidir. Apague o bloco se não houver decisão.
  decisao: {
    texto: "Escreva aqui a decisão, em uma frase.",
    quem: "Cargo ou comitê",
    ate: "10/12/2026"
  },

  // De três a cinco indicadores. "melhor" diz se o bom é o número "maior" ou "menor".
  // "meta" e "anterior" são opcionais.
  indicadores: [
    { nome: "Atendimentos no mês", valor: 480, meta: 450, anterior: 430, melhor: "maior" },
    { nome: "Tempo médio de resposta", valor: 5.5, unidade: "horas", casas: 1, meta: 4, anterior: 6.2, melhor: "menor" },
    { nome: "Atendimentos no prazo", valor: 88, formato: "percentual", meta: 90, anterior: 84, melhor: "maior" }
  ],

  // O título de cada seção é a conclusão, não o assunto.
  secoes: [
    {
      tipo: "linha",
      titulo: "Os atendimentos crescem há três meses",
      descricao: "Atendimentos por mês",
      periodos: ["jul", "ago", "set", "out", "nov"],
      series: [{ nome: "Atendimentos", valores: [410, 395, 412, 430, 480] }],
      meta: 450
    },
    {
      tipo: "barras",
      titulo: "Dúvidas de acesso são o maior motivo de contato",
      descricao: "Atendimentos de novembro, por motivo",
      itens: [
        { nome: "Acesso", valor: 210 },
        { nome: "Pagamento", valor: 145 },
        { nome: "Cadastro", valor: 80 },
        { nome: "Outros", valor: 45 }
      ]
    },
    {
      tipo: "tabela",
      titulo: "Três ações para voltar ao prazo",
      colunas: [{ nome: "Ação" }, { nome: "Responsável" }, { nome: "Prazo" }, { nome: "Horas previstas", formato: "numero", somar: true }],
      linhas: [
        ["Publicar guia de acesso", "Atendimento", "05/12", 12],
        ["Revisar a mensagem de cobrança", "Financeiro", "12/12", 6],
        ["Incluir campo obrigatório no cadastro", "Sistemas", "19/12", 20]
      ]
    },
    {
      tipo: "texto",
      titulo: "Pontos de atenção",
      itens: ["Dezembro tem menos dias úteis.", "O aumento de novembro ainda não tem causa confirmada."]
    }
  ]
};
