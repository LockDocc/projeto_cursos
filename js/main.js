// Dados dos cursos e turmas
const cursos = {
  "excel-basico": ["08:00 às 09:00 (Manhã)", "15:00 às 16:00 (Tarde)"],
  "excel-avancado": ["08:00 às 09:00 (Manhã)", "13:30 às 14:30 (Tarde)"],
  introducao: ["09:30 às 10:30", "11:00 às 12:00", "15:00 às 16:00"],
  ia: ["08:00 às 09:00"],
  scratch: ["09:30 às 10:30"],
  canva: ["11:00 às 12:00", "15:00 às 16:00"],
  word: ["13:30 às 14:30"],
  "terceira-idade": ["09:30 às 10:30", "13:30 às 14:30"],
};

// Pega o parâmetro da URL
const params = new URLSearchParams(window.location.search);
const cursoId = params.get("curso");

// Define o nome e turmas
const cursoSelecionado = document.getElementById("cursoSelecionado");
const turmaSelect = document.getElementById("turma");

if (cursoId && cursos[cursoId]) {
  cursoSelecionado.textContent = `Inscrição no curso: ${formatarNomeCurso(
    cursoId
  )}`;
  cursos[cursoId].forEach((horario) => {
    const option = document.createElement("option");
    option.value = horario;
    option.textContent = horario;
    turmaSelect.appendChild(option);
  });
} else {
  cursoSelecionado.textContent = "Curso não encontrado";
}

// Função para deixar os nomes bonitinhos
function formatarNomeCurso(id) {
  return id
    .replace("-", " ")
    .replace("excel basico", "Excel Básico")
    .replace("excel avancado", "Excel Avançado")
    .replace("introducao", "Introdução à Informática")
    .replace("ia", "Inteligência Artificial")
    .replace("scratch", "Scratch")
    .replace("canva", "Canva")
    .replace("word", "Word")
    .replace("terceira idade", "Terceira Idade");
}

// Captura o formulário
const form = document.getElementById("formInscricao");
const mensagem = document.getElementById("mensagem");

// Salvar inscrição localmente
form.addEventListener("submit", (e) => {
  e.preventDefault();

  const nome = document.getElementById("nome").value.trim();
  const email = document.getElementById("email").value.trim();
  const turma = document.getElementById("turma").value;

  if (!nome || !email || !turma) {
    mensagem.textContent = "Preencha todos os campos corretamente.";
    mensagem.style.color = "red";
    return;
  }

  // Cria objeto
  const inscricao = {
    nome,
    email,
    turma,
    curso: formatarNomeCurso(cursoId),
    data: new Date().toLocaleDateString("pt-BR"),
  };

  // Salva no localStorage
  const inscricoes = JSON.parse(localStorage.getItem("inscricoes")) || [];
  inscricoes.push(inscricao);
  localStorage.setItem("inscricoes", JSON.stringify(inscricoes));

  mensagem.textContent = `Inscrição confirmada para o curso ${inscricao.curso}!`;
  mensagem.style.color = "#4b6cb7";

  form.reset();
});
