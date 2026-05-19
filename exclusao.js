const botoesExcluir =
document.querySelectorAll(".delete");

const modalExclusao =
document.getElementById("modalExclusao");

const nomePetExcluir =
document.getElementById("nomePetExcluir");

const tutorPetExcluir =
document.getElementById("tutorPetExcluir");

const cancelarExclusao =
document.getElementById("cancelarExclusao");

const confirmarExclusao =
document.getElementById("confirmarExclusao");

let linhaSelecionada = null;

botoesExcluir.forEach(function(botao){

  botao.addEventListener("click", function(){

    const nomePet =
    botao.getAttribute("data-nome");

    const tutorPet =
    botao.getAttribute("data-tutor");

    linhaSelecionada =
    botao.closest("tr");

    nomePetExcluir.innerText =
    nomePet;

    tutorPetExcluir.innerText =
    tutorPet;

    modalExclusao.classList.add("active");

  });

});

cancelarExclusao.addEventListener(
  "click",
  function(){

    modalExclusao.classList.remove("active");

  }
);

confirmarExclusao.addEventListener(
  "click",
  function(){

    if(linhaSelecionada){

      linhaSelecionada.remove();

    }

    modalExclusao.classList.remove("active");

  }
);

modalExclusao.addEventListener(
  "click",
  function(event){

    if(event.target === modalExclusao){

      modalExclusao.classList.remove("active");

    }

  }
);