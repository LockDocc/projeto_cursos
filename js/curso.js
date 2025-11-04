document.addEventListener("DOMContentLoaded", () => {
  const tituloCurso = document.getElementById("titulo-curso");
  const descricaoCurso = document.getElementById("descricao-curso");
  const horariosCurso = document.getElementById("horarios-curso");
  const abrirModalBtn = document.getElementById("abrir-modal");

  const modal = document.getElementById("modalHorario");
  const cancelarBtn = document.getElementById("cancelarBtn");
  const formHorario = document.getElementById("formHorario");
  const opcoesHorarios = document.getElementById("opcoes-horarios");

  // Lê o nome do curso da URL
  const params = new URLSearchParams(window.location.search);
  const cursoParam = params.get("curso");

  // Importa dados do arquivo cursos.js (já carregado na página)
  const curso = cursos.find((c) => c.link.includes(cursoParam));

  if (!curso) {
    tituloCurso.textContent = "Curso não encontrado";
    return;
  }

  // Definição dos horários específicos de cada curso
  const horariosPorCurso = {
    "excel-basico": [
      "Segunda e Quarta - 08:00 às 09:00",
      "Segunda e Quarta - 15:00 às 16:00",
    ],
    "excel-avancado": [
      "Terça e Quinta - 08:00 às 09:00",
      "Terça e Quinta - 13:30h às 14:30h",
    ],
    introducao: [
      "Segunda e Quarta - 9:30h às 10:30h",
      "Terça e Quinta - 11h às 12h",
      "Terça e Quinta - 15h às 16h",
    ],
    ia: ["Sexta - 8h às 9h", "Sexta- 15h às 16h"],
    scratch: ["Sexta- 9:30h às 10:30h"],
    canva: ["Sexta - 11h às 12h", "Sexta - 13:30h às 14:30h"],
    word: ["Sexta - 13:30h às 14:30h"],
    "terceira-idade": [
      "Segunda e Quarta - 13:30h às 14:30h",
      "Terça e Quinta - 9:30h às 10:30h",
    ],
  };

  const horarios = horariosPorCurso[cursoParam] || ["Horário não disponível"];

  // Exibe os dados na página
  tituloCurso.textContent = curso.nome;
  descricaoCurso.textContent = curso.descricao;
  horariosCurso.innerHTML = horarios.map((h) => `<li>${h}</li>`).join("");

  // Abre o modal com as opções
  abrirModalBtn.addEventListener("click", () => {
    opcoesHorarios.innerHTML = horarios
      .map(
        (h) =>
          `<label><input type="radio" name="horario" value="${h}"> ${h}</label><br>`
      )
      .join("");
    modal.style.display = "block";
  });

  cancelarBtn.addEventListener("click", () => (modal.style.display = "none"));
  window.addEventListener("click", (e) => {
    if (e.target === modal) modal.style.display = "none";
  });

  // Confirma e redireciona
  formHorario.addEventListener("submit", (e) => {
    e.preventDefault();
    const horarioSelecionado = document.querySelector(
      'input[name="horario"]:checked'
    );
    if (!horarioSelecionado) {
      alert("Selecione um horário!");
      return;
    }

    const horario = horarioSelecionado.value;
    window.location.href = `inscricao.html?curso=${encodeURIComponent(
      cursoParam
    )}&horario=${encodeURIComponent(horario)}`;
  });
});
