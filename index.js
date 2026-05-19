const listaPets = document.getElementById("listaPets");

Object.values(pets).forEach(function(pet) {
  const classeSexo = pet.sexo === "Fêmea" ? "female" : "male";

  listaPets.innerHTML += `
    <tr>
      <td class="pet-name">
        <div class="pet-avatar ${pet.classeAvatar}">
          ${pet.icone}
        </div>
        ${pet.nome}
      </td>

      <td>${pet.especie}</td>
      <td>${pet.raca}</td>
      <td>${pet.idade}</td>

      <td>
        <span class="badge ${classeSexo}">
          ${pet.sexo}
        </span>
      </td>

      <td>${pet.tutor}</td>

      <td class="actions">
        <a href="./detalhes-pet.html?pet=${pet.id}" class="btn-action view">
          👁 Ver
        </a>

        <a href="./editar-pet.html?pet=${pet.id}" class="btn-action edit">
          ✏ Editar
        </a>

        <button class="btn-action delete">
          🗑 Excluir
        </button>
      </td>
    </tr>
  `;
});