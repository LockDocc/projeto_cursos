const cursos = [
  { 
    nome: "Excel Básico",
    id: "excel-basico",
    horarios: ["Segunda - 14h às 16h", "Quarta - 9h às 11h"]
  },
  { 
    nome: "Excel Avançado",
    id: "excel-avancado",
    horarios: ["Terça - 10h às 12h", "Quinta - 15h às 17h"]
  },
  { 
    nome: "Introdução à Informática",
    id: "introducao",
    horarios: ["Segunda - 9h às 11h", "Sexta - 14h às 16h"]
  },
  { 
    nome: "Inteligência Artificial",
    id: "ia",
    horarios: ["Terça - 14h às 16h", "Quinta - 10h às 12h"]
  },
  { 
    nome: "Scratch",
    id: "scratch",
    horarios: ["Sábado - 9h às 11h"]
  },
  { 
    nome: "Canva",
    id: "canva",
    horarios: ["Terça - 13h às 15h", "Quinta - 8h às 10h"]
  },
  { 
    nome: "Word",
    id: "word",
    horarios: ["Segunda - 8h às 10h", "Quarta - 14h às 16h"]
  },
  { 
    nome: "Terceira Idade",
    id: "terceira-idade",
    horarios: ["Terça - 9h às 11h", "Sexta - 10h às 12h"]
  }
];

document.addEventListener("DOMContentLoaded", () => {
  const params = new URLSearchParams(window.location.search);
  const cursoId = params.get("curso");

  const curso = cursos.find(c => c.id === cursoId);

  if (curso) {
    document.getElementById("cursoSelecionado").textContent = `Curso: ${curso.nome}`;

    const selectHorario = document.getElementById("horario");
    curso.horarios.forEach(h => {
      const opt = document.createElement("option");
      opt.value = h;
      opt.textContent = h;
      selectHorario.appendChild(opt);
    });
  } else {
    document.querySelector(".inscricao-container").innerHTML = `
      <p>⚠️ Curso não encontrado. <a href="index.html">Voltar</a></p>
    `;
    return;
  }

  // Manipular envio do formulário
  document.getElementById("formInscricao").addEventListener("submit", (e) => {
    e.preventDefault();

    const nome = document.getElementById("nome").value.trim();
    const email = document.getElementById("email").value.trim();
    const telefone = document.getElementById("telefone").value.trim();
    const horario = document.getElementById("horario").value;

    if (!nome || !email || !telefone || !horario) {
      alert("Por favor, preencha todos os campos!");
      return;
    }

    const mensagem = document.getElementById("mensagem");
    mensagem.innerHTML = `
      ✅ Inscrição realizada com sucesso!<br>
      <strong>${nome}</strong> está inscrito(a) em <strong>${curso.nome}</strong><br>
      Horário: ${horario}<br><br>
      <a href="index.html" class="btn">Voltar à página inicial</a>
    `;

    // Limpa o formulário
    document.getElementById("formInscricao").reset();
    document.getElementById("formInscricao").style.display = "none";
  });
});
