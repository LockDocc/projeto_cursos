// Lista dos cursos (pode ser importada de cursos.js, mas aqui deixamos local para simplicidade)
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
    horarios: ["Sexta - 13:30h às 14:30h"],
  },
  {
    nome: "Terceira Idade",
    id: "terceira-idade",
    icone: "https://img.icons8.com/color/96/elderly-person.png",
    descricao: "Cursos voltados à inclusão digital.",
    horarios: [
      "Segunda e Quarta - 13:30h às 14:30h",
      "Terça e Quinta - 9:30h às 10:30h",
    ],
  },
];

function renderizarListaCursos(listaCursos) {
  const container = document.querySelector(".curso-container");
  let htmlContent = "";

  // Adicione o loop forEach aqui!
  listaCursos.forEach((curso) => {
    // O card é gerado DENTRO do loop para cada 'curso'
    htmlContent += `
      <div class="curso-card">
        <img src="${curso.icone}" alt="Ícone ${curso.nome}" class="curso-icone">
        <h3>${curso.nome}</h3> 
        <p>${curso.descricao}</p>
        
        <a href="detalhes-curso.html?curso=${curso.id}" class="btn-inscrever">
          Ver Detalhes e Inscrever-se
        </a>
      </div>
        `;
  }); // Fim do loop forEach

  // E aqui, o conteúdo final é inserido no container
  container.innerHTML = htmlContent;
}

document.addEventListener("DOMContentLoaded", () => {
  const params = new URLSearchParams(window.location.search);
  const cursoId = params.get("curso");

  // Lógica para página de detalhes (se 'cursoId' existir)
  if (cursoId) {
    // **Este bloco deve estar no arquivo 'detalhes-curso.js'**
    // Mantenha essa lógica em 'cursos.js' por enquanto, mas saiba que ela
    // só funciona se você tiver os elementos HTML corretos na página.
    const curso = cursos.find((c) => c.id === cursoId);

    if (curso) {
      // ... (Toda a sua lógica atual de preencher ícone, nome, descrição, etc.)
      // **IMPORTANTE: Certifique-se de que esses IDs (curso-icone, curso-nome, etc.)**
      // **existem no HTML da sua página de detalhes.**
    } else {
      // Se o cursoId foi passado, mas não existe
      document.querySelector(".curso-container").innerHTML = `
                <p>⚠️Curso não encontrado. <a href="inscricoes.html">Voltar para a lista</a></p>
            `;
    }
  } else {
    // Lógica para página de LISTAGEM (se 'cursoId' NÃO existir)
    renderizarListaCursos(cursos);
  }
});
