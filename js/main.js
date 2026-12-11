const SUPERHEROES_URL = 'https://akabab.github.io/superhero-api/api/all.json';
const ALINEACION_LABELS = {
    '-': 'Sin datos',
    bad: 'Malo',
    good: 'Bueno',
    neutral: 'Neutral'
};
let superheroesPromise;

function mostrarValor(valor) {
    if (valor === null || valor === undefined || valor === '') {
        return 'No disponible';
    }

    return Array.isArray(valor) ? valor.join(', ') : String(valor);
}

function crearSeccionDatos(titulo, datos) {
    const seccion = document.createElement('section');
    seccion.className = 'hero-card__section';

    const encabezado = document.createElement('h4');
    encabezado.className = 'hero-card__section-title';
    encabezado.textContent = titulo;
    seccion.appendChild(encabezado);

    const lista = document.createElement('dl');
    lista.className = 'hero-card__details';

    for (const [etiqueta, valor] of datos) {
        const termino = document.createElement('dt');
        termino.textContent = etiqueta;

        const definicion = document.createElement('dd');
        definicion.textContent = mostrarValor(valor);

        lista.append(termino, definicion);
    }

    seccion.appendChild(lista);
    return seccion;
}

function poblarFiltro(select, valores, formatear = valor => valor) {
    const valorSeleccionado = select.value;
    const opciones = [...new Set(valores
        .filter(valor => typeof valor === 'string' && valor.trim())
        .map(valor => valor.trim()))]
        .sort((a, b) => a.localeCompare(b, 'es'));

    select.replaceChildren(new Option('Todas', ''));
    for (const valor of opciones) {
        select.appendChild(new Option(formatear(valor), valor));
    }

    select.value = opciones.includes(valorSeleccionado) ? valorSeleccionado : '';
}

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
        // Obtenemos la lista completa; las búsquedas posteriores reutilizan los datos descargados.
        const superheroes = await cargarSuperheroes();
        const publisherFilter = document.getElementById('publisher-filter');
        const alignmentFilter = document.getElementById('alignment-filter');
        const biography = superhero => superhero.biography || {};

        poblarFiltro(publisherFilter, superheroes.map(superhero => biography(superhero).publisher));
        poblarFiltro(
            alignmentFilter,
            superheroes.map(superhero => biography(superhero).alignment),
            valor => ALINEACION_LABELS[valor] || valor
        );

        const searchTerm = document.getElementById('hero-search').value.trim().toLowerCase();
        const publisher = publisherFilter.value;
        const alignment = alignmentFilter.value;
        const contenedorResultados = document.getElementById('hero-results');
        contenedorResultados.querySelectorAll('.hero-card').forEach(tarjeta => tarjeta.remove());

        if (!searchTerm && !publisher && !alignment) {
            searchStatus.textContent = 'Escribe un nombre o selecciona algún filtro.';
            return;
        }

        // Combinamos la búsqueda por nombre o ID con los filtros seleccionados.
        const resultados = superheroes.filter(superhero => {
            const coincideTexto = !searchTerm ||
                superhero.name.toLowerCase().includes(searchTerm) ||
                String(superhero.id) === searchTerm;
            const datosBiograficos = biography(superhero);

            return coincideTexto &&
                (!publisher || datosBiograficos.publisher === publisher) &&
                (!alignment || datosBiograficos.alignment === alignment);
        });

        if (resultados.length === 0) {
            searchStatus.textContent = 'No se encontraron superhéroes con esos criterios.';
            return;
        }

        for (const data of resultados) {
            const powerstats = data.powerstats || {};
            const appearance = data.appearance || {};
            const biography = data.biography || {};
            const work = data.work || {};
            const connections = data.connections || {};

            const tarjeta = document.createElement('details');
            tarjeta.className = 'hero-card';

            const resumen = document.createElement('summary');
            resumen.className = 'hero-card__summary';

            const nombre = document.createElement('h3');
            nombre.className = 'hero-card__name';
            nombre.textContent = mostrarValor(data.name);

            const miniatura = document.createElement('img');
            miniatura.className = 'hero-card__thumbnail';
            miniatura.src = data.images && (data.images.sm || data.images.xs)
                ? data.images.sm || data.images.xs
                : '';
            miniatura.alt = `Imagen de ${mostrarValor(data.name)}`;
            miniatura.loading = 'lazy';
            if (miniatura.src) {
                resumen.appendChild(miniatura);
            }

            resumen.appendChild(nombre);

            const id = document.createElement('span');
            id.className = 'hero-card__id';
            id.textContent = `ID ${mostrarValor(data.id)}`;
            resumen.appendChild(id);
            tarjeta.appendChild(resumen);

            const contenido = document.createElement('div');
            contenido.className = 'hero-card__content';
            const slug = document.createElement('p');
            slug.className = 'hero-card__slug';
            slug.textContent = `Slug: ${mostrarValor(data.slug)}`;
            contenido.appendChild(slug);

            const resumenVisual = document.createElement('div');
            resumenVisual.className = 'hero-card__overview';

            const imagen = document.createElement('img');
            imagen.className = 'hero-card__image';
            imagen.src = data.images && (data.images.md || data.images.sm)
                ? data.images.md || data.images.sm
                : '';
            imagen.alt = `Imagen de ${mostrarValor(data.name)}`;
            imagen.loading = 'lazy';
            if (imagen.src) {
                resumenVisual.appendChild(imagen);
            } else {
                resumenVisual.classList.add('hero-card__overview--without-image');
            }

            const panelEstadisticas = document.createElement('div');
            panelEstadisticas.className = 'hero-card__stats-panel';

            const estadisticas = document.createElement('ul');
            estadisticas.className = 'hero-card__stats';

            for (const [clave, etiqueta] of [
                ['intelligence', 'Inteligencia'],
                ['strength', 'Fuerza'],
                ['speed', 'Velocidad'],
                ['durability', 'Durabilidad'],
                ['power', 'Poder'],
                ['combat', 'Combate']
            ]) {
                const estadistica = document.createElement('li');
                estadistica.className = `hero-card__stat hero-card__stat--${clave}`;
                estadistica.textContent = `${etiqueta}: ${mostrarValor(powerstats[clave])}`;
                estadisticas.appendChild(estadistica);
            }

            const tituloEstadisticas = document.createElement('h4');
            tituloEstadisticas.className = 'hero-card__section-title';
            tituloEstadisticas.textContent = 'Estadísticas';
            panelEstadisticas.append(tituloEstadisticas, estadisticas);
            resumenVisual.appendChild(panelEstadisticas);
            contenido.appendChild(resumenVisual);

            contenido.appendChild(crearSeccionDatos('Apariencia', [
                ['Género', appearance.gender],
                ['Raza', appearance.race],
                ['Altura', appearance.height && appearance.height[1] || appearance.height],
                ['Peso', appearance.weight && appearance.weight[1] || appearance.weight],
                ['Color de ojos', appearance.eyeColor],
                ['Color de pelo', appearance.hairColor]
            ]));

            contenido.appendChild(crearSeccionDatos('Biografía', [
                ['Nombre del personaje', data.name],
                ['Nombre completo', biography.fullName],
                ['Alter egos', biography.alterEgos],
                ['Alias', biography.aliases],
                ['Lugar de nacimiento', biography.placeOfBirth],
                ['Primera aparición', biography.firstAppearance],
                ['Editorial', biography.publisher],
                ['Alineación', biography.alignment]
            ]));

            contenido.appendChild(crearSeccionDatos('Trabajo', [
                ['Ocupación', work.occupation],
                ['Base', work.base]
            ]));

            contenido.appendChild(crearSeccionDatos('Conexiones', [
                ['Afiliaciones', connections.groupAffiliation],
                ['Familiares', connections.relatives]
            ]));

            tarjeta.appendChild(contenido);
            contenedorResultados.appendChild(tarjeta);
        }

        searchStatus.textContent = `Se encontraron ${resultados.length} superhéroes.`;
    } catch (error) {
        searchStatus.textContent = 'No se pudo cargar o buscar la información de los superhéroes.';
        console.error('Error al buscar el superhéroe:', error);
    }
}

async function inicializarFiltros() {
    const searchStatus = document.getElementById('search-status');

    try {
        const superheroes = await cargarSuperheroes();
        poblarFiltro(
            document.getElementById('publisher-filter'),
            superheroes.map(superhero => (superhero.biography || {}).publisher)
        );
        poblarFiltro(
            document.getElementById('alignment-filter'),
            superheroes.map(superhero => (superhero.biography || {}).alignment),
            valor => ALINEACION_LABELS[valor] || valor
        );
        searchStatus.textContent = 'Escribe un nombre o selecciona algún filtro.';
    } catch (error) {
        searchStatus.textContent = 'No se pudieron cargar los filtros. Puedes intentarlo de nuevo al buscar.';
        console.error('Error al cargar los filtros:', error);
    }
}

inicializarFiltros();