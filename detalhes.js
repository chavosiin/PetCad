const params = new URLSearchParams(window.location.search);

const petId = params.get("pet");

const pet = pets[petId];

/* SE NÃO EXISTIR */

if (!pet) {

  window.location.href = "./index.html";

}

/* DADOS */

document.getElementById("petIcone").innerText =
pet.icone;

document.getElementById("petNome").innerText =
pet.nome;

document.getElementById("petDescricao").innerText =
`${pet.especie} · ${pet.raca}`;

document.getElementById("petSexo").innerText =
pet.sexo;

document.getElementById("infoNome").innerText =
pet.nome;

document.getElementById("infoEspecie").innerText =
pet.especie;

document.getElementById("infoRaca").innerText =
pet.raca;

document.getElementById("infoIdade").innerText =
pet.idade;

document.getElementById("infoSexo").innerText =
pet.sexo;

document.getElementById("infoTutor").innerText =
pet.tutor;

document.getElementById("infoObs").innerText =
pet.observacoes;

/* BADGE */

const badgeSexo =
document.getElementById("petSexo");

if (pet.sexo === "Fêmea") {

  badgeSexo.classList.add("female");

} else {

  badgeSexo.classList.add("male");

}

/* BOTÃO EDITAR */

const btnEditar =
document.getElementById("btnEditar");

btnEditar.href =
`./editar-pet.html?pet=${pet.id}`;

/* MODAL EXCLUIR */

const modalExclusao =
document.getElementById("modalExclusao");

const btnExcluir =
document.getElementById("btnExcluir");

const nomePetExcluir =
document.getElementById("nomePetExcluir");

const tutorPetExcluir =
document.getElementById("tutorPetExcluir");

const cancelarExclusao =
document.getElementById("cancelarExclusao");

const confirmarExclusao =
document.getElementById("confirmarExclusao");

/* ABRIR MODAL */

btnExcluir.addEventListener(
  "click",
  function () {

    nomePetExcluir.innerText =
    pet.nome;

    tutorPetExcluir.innerText =
    pet.tutor;

    modalExclusao.classList.add("active");

  }
);

/* FECHAR */

cancelarExclusao.addEventListener(
  "click",
  function () {

    modalExclusao.classList.remove("active");

  }
);

/* CONFIRMAR */

confirmarExclusao.addEventListener(
  "click",
  function () {

    alert(
      `${pet.nome} foi excluído com sucesso!`
    );

    window.location.href =
    "./index.html";

  }
);

/* FECHAR CLICANDO FORA */

modalExclusao.addEventListener(
  "click",
  function (event) {

    if (event.target === modalExclusao) {

      modalExclusao.classList.remove("active");

    }

  }
);