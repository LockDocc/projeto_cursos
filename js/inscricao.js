// A lista de cursos (const cursos = [...]) permanece a mesma
const cursos = [
  {
    nome: "Excel Básico",
    id: "excel-basico",
    icone: "https://img.icons8.com/color/96/ms-excel.png",
    descricao: "Aprenda as bases do Excel.",
    horarios: ["Segunda - 14h às 16h", "Quarta - 9h às 11h"],
  },
  {
    nome: "Excel Avançado",
    id: "excel-avancado",
    icone: "https://img.icons8.com/color/96/spreadsheet.png",
    descricao: "Recursos avançados e fórmulas.",
    horarios: ["Terça - 10h às 12h", "Quinta - 15h às 17h"],
  },
  {
    nome: "Introdução à Informática",
    id: "introducao",
    icone: "https://img.icons8.com/color/96/computer.png",
    descricao: "Primeiros passos no computador.",
    horarios: ["Segunda - 9h às 11h", "Sexta - 14h às 16h"],
  },
  {
    nome: "Inteligência Artificial",
    id: "ia",
    icone: "https://img.icons8.com/color/96/artificial-intelligence.png",
    descricao: "Conceitos e práticas de IA.",
    horarios: ["Terça - 14h às 16h", "Quinta - 10h às 12h"],
  },
  {
    nome: "Scratch",
    id: "scratch",
    icone: "https://img.icons8.com/color/96/scratch.png",
    descricao: "Aprenda lógica de programação brincando.",
    horarios: ["Sábado - 9h às 11h"],
  },
  {
    nome: "Canva",
    id: "canva",
    icone: "https://img.icons8.com/color/96/canva.png",
    descricao: "Criação de designs e apresentações.",
    horarios: ["Terça - 13h às 15h", "Quinta - 8h às 10h"],
  },
  {
    nome: "Word",
    id: "word",
    icone: "https://img.icons8.com/color/96/ms-word.png",
    descricao: "Domine o editor de texto mais usado.",
    horarios: ["Segunda - 8h às 10h", "Quarta - 14h às 16h"],
  },
  {
    nome: "Terceira Idade",
    id: "terceira-idade",
    icone: "https://img.icons8.com/color/96/elderly-person.png",
    descricao: "Cursos voltados à inclusão digital.",
    horarios: ["Terça - 9h às 11h", "Sexta - 10h às 12h"],
  },
];

document.addEventListener("DOMContentLoaded", () => {
  const params = new URLSearchParams(window.location.search);
  const cursoId = params.get("curso");
  const horarioEscolhido = params.get("horario"); // Pega o horário da URL

  const curso = cursos.find((c) => c.id === cursoId);
console.log("------------------- DEBUG INSCRIÇÃO -------------------");
console.log("1. ID LIDO DA URL:", cursoId);
console.log("2. Horário LIDO DA URL:", horarioEscolhido);
console.log("3. Curso ENCONTRADO no Array:", curso); // Se for 'undefined', falhou!
console.log("-----------------------------------------------------");
  // Seletores de elementos
  const nomeCursoElement = document.getElementById("nome-curso-form");
  const cursoSelecionadoInput = document.getElementById("curso-selecionado");

  // Elementos da nova estrutura de exibição de horário
  const horarioExibido = document.getElementById("horario-exibido");
  const horarioInputHidden = document.getElementById(
    "horario-selecionado-input"
  );

  const form = document.getElementById("form-inscricao");
  const feedback = document.getElementById("mensagem-feedback");
  const linkVoltar = document.getElementById("link-voltar-rodape"); // Assumindo o ID do rodapé

  // O fluxo só deve continuar se o CURSO e o HORÁRIO estiverem na URL
  if (curso && horarioEscolhido) {
    // 💥 CORREÇÃO PRINCIPAL: Garante que o formulário está visível
    form.style.display = "block"; // Ou "flex", dependendo do seu CSS. 'block' é um bom padrão.

    // 1. Carrega as informações do curso
    nomeCursoElement.textContent = curso.nome;
    cursoSelecionadoInput.value = curso.id;

    // 2. Define o link de voltar para a página de detalhes do curso
    if (linkVoltar) {
      linkVoltar.href = `detalhes-curso.html?curso=${curso.id}`;
    }

    // 3. Exibe o Horário e salva no campo hidden
    if (horarioExibido && horarioInputHidden) {
      horarioExibido.textContent = horarioEscolhido;
      horarioInputHidden.value = horarioEscolhido;
    }

    // 4. Lida com a submissão do formulário
    form.addEventListener("submit", (event) => {
      event.preventDefault();

      const dadosInscricao = {
        curso: curso.nome,
        horario: horarioInputHidden.value, // Pega do campo hidden
        nome: document.getElementById("nome").value,
        email: document.getElementById("email").value,
        telefone: document.getElementById("telefone").value,
      };

      // Simulação de envio para um servidor (Backend)
      console.log("Dados de Inscrição:", dadosInscricao);

      // Feedback para o usuário
      feedback.textContent = `🎉 Inscrição para ${dadosInscricao.curso} no horário de ${dadosInscricao.horario} realizada com sucesso!`;
      feedback.style.color = "#4CAF50"; // Cor verde para sucesso
      form.reset(); // Limpa o formulário
    });
  } else {
    // Caso o ID do curso ou o Horário esteja faltando
    form.style.display = "none";
    nomeCursoElement.textContent = "Erro!";
    feedback.textContent =
      "❌ Dados de curso ou horário incompletos. Por favor, volte para a lista e selecione um horário.";
    feedback.style.color = "red";
  }
});
