const SUPERHEROES_URL = 'https://akabab.github.io/superhero-api/api/all.json';
let superheroesPromise;

// Descarga la lista una sola vez y reutiliza la misma petición en búsquedas posteriores.
async function cargarSuperheroes() {
    if (!superheroesPromise) {
        superheroesPromise = fetch(SUPERHEROES_URL)
            .then(response => {
                if (!response.ok) {
                    throw new Error(`La API respondió con el estado ${response.status}`);
                }

                return response.json();
            })
            .then(superheroes => {
                if (!Array.isArray(superheroes)) {
                    throw new Error('La respuesta de la API no contiene una lista de superhéroes');
                }

                return superheroes;
            })
            .catch(error => {
                // Si falla la descarga, permitimos volver a intentarlo en la próxima búsqueda.
                superheroesPromise = null;
                throw error;
            });
    }

    return superheroesPromise;
}

async function buscarSuperheroe(event) {
    event.preventDefault();
    const searchStatus = document.getElementById('search-status');

    try {
        // Normalizamos el texto para que la búsqueda no distinga mayúsculas ni espacios externos.
        const searchTerm = document.getElementById('hero-search').value.trim().toLowerCase();

        if (!searchTerm) {
            searchStatus.textContent = 'Escribe el nombre o el ID de un superhéroe.';
            return;
        }

        // Obtenemos la lista completa; las búsquedas posteriores reutilizan los datos descargados.
        const superheroes = await cargarSuperheroes();

        // Buscamos coincidencias parciales por nombre o coincidencias exactas por ID.
        const resultados = superheroes.filter(superhero =>
            superhero.name.toLowerCase().includes(searchTerm) ||
            String(superhero.id) === searchTerm
        );

        // Quitamos las tarjetas anteriores para mostrar únicamente los resultados actuales.
        const contenedorResultados = document.getElementById('hero-results');
        contenedorResultados.querySelectorAll('.hero-card').forEach(tarjeta => tarjeta.remove());

        if (resultados.length === 0) {
            searchStatus.textContent = 'No se encontraron superhéroes con ese nombre o ID.';
            return;
        }

        for (const data of resultados) {
            const tarjeta = document.createElement('article');
            tarjeta.className = 'hero-card';
            const principal = document.createElement('section');
            
            const nombre = document.createElement('h2');
            //clases
            nombre.textContent = `Nombre: ${data.name}`;
            tarjeta.appendChild(nombre);

            const id = document.createElement('p');
            //clases
            id.textContent = `ID: ${data.id}`;
            tarjeta.appendChild(id);

            const estadisticas = document.createElement('ul');
            //clases 

            const inteligencia = document.createElement('li');
            inteligencia.textContent = `Inteligencia: ${data.powerstats.intelligence}`;
            //Añadir las clases aqui
            estadisticas.appendChild(inteligencia);

            const velocidad = document.createElement('li');
            velocidad.textContent = `Velocidad: ${data.powerstats.speed}`;
            //Añadir las clases
            estadisticas.appendChild(velocidad);

            const durabilidad = document.createElement('li');
            durabilidad.textContent = `Durabilidad: ${data.powerstats.durability}`;
            //Clases
            estadisticas.appendChild(durabilidad);

            const poder = document.createElement('li');
            poder.textContent = `Poder: ${data.powerstats.power}`;
            //Clases
            estadisticas.appendChild(poder);

            const combate = document.createElement('li');
            combate.textContent = `Combate: ${data.powerstats.combat}`;
            //clases
            estadisticas.appendChild(combate);

            tarjeta.appendChild(estadisticas);

            const biografia = document.createElement('div');
            contenedorResultados.appendChild(tarjeta);
        }

        searchStatus.textContent = `Se encontraron ${resultados.length} superhéroes.`;
    } catch (error) {
        searchStatus.textContent = 'No se pudo cargar o buscar la información de los superhéroes.';
        console.error('Error al buscar el superhéroe:', error);
    }
}