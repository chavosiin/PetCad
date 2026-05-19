document.addEventListener("DOMContentLoaded", function () {
  const pets = {
    theo: {
      nome: "Theo",
      especie: "Cão",
      raca: "SRD",
      idade: "3",
      sexo: "Macho",
      tutor: "May Vitória",
      observacoes: "Vacinas em dia. Alérgico a frango."
    },

    baituxe: {
      nome: "Baituxe",
      especie: "Gato",
      raca: "SRD",
      idade: "2",
      sexo: "Macho",
      tutor: "Selena",
      observacoes: "Muito brincalhão e carinhoso."
    },

    pipoca: {
      nome: "Pipoca",
      especie: "Pássaro",
      raca: "Calopsita",
      idade: "1",
      sexo: "Fêmea",
      tutor: "Carlos Souza",
      observacoes: "Gosta de cantar e ficar próxima à janela."
    }
  };

  const params = new URLSearchParams(window.location.search);
  const petId = params.get("pet");

  const pet = pets[petId];

  if (!pet) {
    alert("Pet não encontrado. Verifique o link.");
    window.location.href = "./index.html";
    return;
  }

  document.getElementById("subtitulo").textContent =
    "Atualize os dados de " + pet.nome;

  document.getElementById("nomePet").value = pet.nome;
  document.getElementById("especiePet").value = pet.especie;
  document.getElementById("racaPet").value = pet.raca;
  document.getElementById("idadePet").value = pet.idade;
  document.getElementById("sexoPet").value = pet.sexo;
  document.getElementById("observacoesPet").value = pet.observacoes;

  const selecionarTutor = document.getElementById("selecionarTutor");
  const tutorSelecionado = document.getElementById("tutorSelecionado");

  selecionarTutor.value = pet.tutor;
  tutorSelecionado.textContent = "👤 " + pet.tutor;

  selecionarTutor.addEventListener("change", function () {
    if (selecionarTutor.value) {
      tutorSelecionado.textContent = "👤 " + selecionarTutor.value;
    } else {
      tutorSelecionado.textContent = "👤 Nenhum tutor selecionado";
    }
  });

  document
    .getElementById("formEditarPet")
    .addEventListener("submit", function (event) {
      event.preventDefault();

      alert("Alterações salvas com sucesso!");

      window.location.href = "./index.html";
    });
});