const petsCadastrados = [

  {
    nome: "Theo",
    tutor: "May Vitória"
  },

  {
    nome: "Baituxe",
    tutor: "Selena"
  },

  {
    nome: "Pipoca",
    tutor: "Carlos Souza"
  }

];

const formPet =
document.getElementById("formPet");

const nomePet =
document.getElementById("nomePet");

const nomeTutor =
document.getElementById("nomeTutor");

const alertaDuplicado =
document.getElementById("alertaDuplicado");

const nomeDuplicado =
document.getElementById("nomeDuplicado");

const tutoraDuplicada =
document.getElementById("tutoraDuplicada");

const botaoSalvar =
document.querySelector(".save");

/* SUBMIT */

formPet.addEventListener(
  "submit",
  function(event){

    event.preventDefault();

    /* RESET */

    alertaDuplicado.style.display = "none";

    nomePet.classList.remove("input-erro");

    nomeTutor.classList.remove("input-erro");

    botaoSalvar.disabled = false;

    /* VALORES */

    const nomeDigitado =
    nomePet.value.trim().toLowerCase();

    const tutorDigitado =
    nomeTutor.value.trim().toLowerCase();

    /* BUSCA DUPLICADO */

    const petDuplicado =
    petsCadastrados.find(function(pet){

      return (
        pet.nome.toLowerCase() === nomeDigitado &&
        pet.tutor.toLowerCase() === tutorDigitado
      );

    });

    /* SE EXISTIR */

    if(petDuplicado){

      alertaDuplicado.style.display = "block";

      nomeDuplicado.innerText =
      `"${petDuplicado.nome}"`;

      tutoraDuplicada.innerText =
      petDuplicado.tutor;

      nomePet.classList.add("input-erro");

      nomeTutor.classList.add("input-erro");

      botaoSalvar.disabled = true;

      return;
    }

    /* SUCESSO */

    alert("Pet cadastrado com sucesso!");

  }
);