

const btnBuscar = document.getElementById('btnBuscar');
const pokemonInput = document.getElementById('pokemonInput');
const pokemonResult = document.getElementById('pokemonResult');

btnBuscar.addEventListener('click', () => {
  const pokemon = pokemonInput.value.trim().toLowerCase();

  if (pokemon === '') {
    alert('Por favor ingresa el nombre o número de un Pokémon');
    return;
  }

  fetch(`https://pokeapi.co/api/v2/pokemon/${pokemon}`)
    .then(response => {
      if (!response.ok) throw new Error("Pokémon no encontrado");
      return response.json();
    })
    .then(data => {
      const { name, sprites, types, id, height, weight } = data;
      const typeList = types.map(t => t.type.name).join(', ');

      pokemonResult.classList.remove('hidden');
      pokemonResult.innerHTML = `
        <h2>#${id} - ${name.charAt(0).toUpperCase() + name.slice(1)}</h2>
        <img src="${sprites.front_default}" alt="${name}">
        <p><strong>Tipo:</strong> ${typeList}</p>
        <p><strong>Altura:</strong> ${height / 10} m</p>
        <p><strong>Peso:</strong> ${weight / 10} kg</p>
        <p><strong>Habilidades:</strong> ${data.abilities.map(a => a.ability.name).join(', ')}</p>
        <p><strong>Movimientos:</strong> ${data.moves.slice(0, 5).map(m => m.move.name).join(', ')}</p>
        <p><strong>Especie:</strong> ${data.species.name}</p>
      `;
    })
    .catch(error => {
      pokemonResult.classList.remove('hidden');
      pokemonResult.innerHTML = `<p style="color:red;">❌ ${error.message}</p>`;
    });
});
