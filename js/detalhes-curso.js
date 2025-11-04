// A lista de cursos precisa ser repetida ou importada aqui
const cursos = [
 {
  nome: "Excel Básico",
  id: "excel-basico",
  icone: "https://img.icons8.com/color/96/ms-excel.png",
  descricao: "Aprenda as bases do Excel.",
   horarios: [
      "Segunda e Quarta - 08:00 às 09:00",
      "Segunda e Quarta - 15:00 às 16:00",
    ],
 },
 {
  nome: "Excel Avançado",
  id: "excel-avancado",
  icone: "https://img.icons8.com/color/96/spreadsheet.png",
  descricao: "Recursos avançados e fórmulas.",
  horarios: [
      "Terça e Quinta - 08:00 às 09:00",
      "Terça e Quinta - 13:30h às 14:30h",
    ],
 },
 {
  nome: "Introdução à Informática",
  id: "introducao",
  icone: "https://img.icons8.com/color/96/computer.png",
  descricao: "Primeiros passos no computador.",
  horarios: [
      "Segunda e Quarta - 9:30h às 10:30h",
      "Terça e Quinta - 11h às 12h",
      "Terça e Quinta - 15h às 16h",
    ],
 },
 {
  nome: "Inteligência Artificial",
  id: "ia",
  icone: "https://img.icons8.com/color/96/artificial-intelligence.png",
  descricao: "Conceitos e práticas de IA.",
  horarios: ["Sexta - 8h às 9h", "Sexta- 15h às 16h"],
 },
 {
  nome: "Scratch",
  id: "scratch",
  icone: "https://img.icons8.com/color/96/scratch.png",
  descricao: "Aprenda lógica de programação brincando.",
  horarios: ["Sexta- 9:30h às 10:30h"],
 },
 {
  nome: "Canva",
  id: "canva",
  icone: "https://img.icons8.com/color/96/canva.png",
  descricao: "Criação de designs e apresentações.",
  horarios: ["Sexta - 11h às 12h", "Sexta - 13:30h às 14:30h"],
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
 // 1. Pega o ID do curso na URL (Recuperação dinâmica)
 const params = new URLSearchParams(window.location.search);
 const cursoId = params.get("curso");
 const curso = cursos.find((c) => c.id === cursoId);

 // Seletores de elementos
 const cursoNomeElement = document.getElementById("curso-nome");
 const cursoDescricaoElement = document.getElementById("curso-descricao");
 const cursoIconeElement = document.getElementById("curso-icone");
 const horariosDiv = document.getElementById("curso-horarios");
 const btnInscrever = document.getElementById("btnInscrever");
 const btnVoltarLista = document.querySelector(".btn-voltar-lista");

 if (!curso) {
  // ... (Tratamento de erro)
  return;
 }

 // --- 2. Exibe as informações do curso ---
 cursoNomeElement.textContent = curso.nome;
 cursoDescricaoElement.textContent = curso.descricao;
 cursoIconeElement.src = curso.icone;

 // --- 3. Monta os horários como cartões clicáveis ---
 horariosDiv.innerHTML = ""; // Limpa qualquer conteúdo (boa prática)
 curso.horarios.forEach((horario, index) => {
  const card = document.createElement("div");
  card.classList.add("horario-card");
    const radioId = `${curso.id}_h${index}`; // ID único para o radio

  card.innerHTML = `
   <input type="radio" name="horario_selecionado" id="${radioId}" value="${horario}">
   <label for="${radioId}">${horario}</label>
  `;
  horariosDiv.appendChild(card);
    
    // NOVO: Adiciona o listener de clique ao cartão
    card.addEventListener('click', () => {
        // Remove a classe 'selecionado' de todos os outros cartões
        document.querySelectorAll('.horario-card').forEach(c => {
            c.classList.remove('selecionado');
        });
        
        // Marca o radio button e adiciona a classe visual de 'selecionado'
        const radio = document.getElementById(radioId);
        if (radio) {
            radio.checked = true;
            card.classList.add('selecionado');
        }
    });
 });

 // --- 4. Botão de inscrição ---
 btnInscrever.addEventListener("click", () => {
  // Encontra o radio button selecionado dentro do grupo 'horario_selecionado'
  const selecionado = document.querySelector(
   'input[name="horario_selecionado"]:checked'
  );

  if (!selecionado) {
   alert("Selecione um horário para continuar com a inscrição!");
   return;
  }

  const horarioEscolhido = selecionado.value;

  // Redireciona para a página de inscrição, passando o ID e o horário
  const params = new URLSearchParams({
   curso: curso.id,
   horario: horarioEscolhido,
  });

  // Redireciona para o formulário de inscrição
  window.location.href = `inscricao.html?${params.toString()}`;
 });
});