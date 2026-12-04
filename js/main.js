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

            const encabezado = document.createElement('div');
            encabezado.className = 'hero-card__heading';

            const nombre = document.createElement('h3');
            nombre.className = 'hero-card__name';
            nombre.textContent = `Nombre: ${data.name}`;
            encabezado.appendChild(nombre);

            const id = document.createElement('span');
            id.className = 'hero-card__id';
            id.textContent = `ID: ${data.id}`;
            encabezado.appendChild(id);
            tarjeta.appendChild(encabezado);

            const estadisticas = document.createElement('ul');
            estadisticas.className = 'hero-card__stats';

            const stats_title = document.createElement('legend');
            stats_title.textContent = 'Estadísticas'
            estadisticas.appendChild(stats_title);
            const inteligencia = document.createElement('li');
            inteligencia.className = 'hero-card__stat hero-card__stat--intelligence';
            inteligencia.textContent = `Inteligencia: ${data.powerstats.intelligence}`;
            estadisticas.appendChild(inteligencia);

            const velocidad = document.createElement('li');
            velocidad.className = 'hero-card__stat hero-card__stat--speed';
            velocidad.textContent = `Velocidad: ${data.powerstats.speed}`;
            estadisticas.appendChild(velocidad);

            const durabilidad = document.createElement('li');
            durabilidad.className = 'hero-card__stat hero-card__stat--durability';
            durabilidad.textContent = `Durabilidad: ${data.powerstats.durability}`;
            estadisticas.appendChild(durabilidad);

            const poder = document.createElement('li');
            poder.className = 'hero-card__stat hero-card__stat--power';
            poder.textContent = `Poder: ${data.powerstats.power}`;
            estadisticas.appendChild(poder);

            const combate = document.createElement('li');
            combate.className = 'hero-card__stat hero-card__stat--combat';
            combate.textContent = `Combate: ${data.powerstats.combat}`;
            estadisticas.appendChild(combate);

            tarjeta.appendChild(estadisticas);

            const aparienca = document.createElement('ul');
            apariencia.className = 'hero-card_appearance';

            const genero = document.createElement('li');
            genero.textContent = 'Género: ${data.appearance.gender}';
            genero.className = 'hero-card_';

            const raza = document.createElement('li');
            raza.textContent = `Raza: ${data}`;`
            contenedorResultados.appendChild(tarjeta);
        }

        searchStatus.textContent = `Se encontraron ${resultados.length} superhéroes.`;
    } catch (error) {
        searchStatus.textContent = 'No se pudo cargar o buscar la información de los superhéroes.';
        console.error('Error al buscar el superhéroe:', error);
    }
}