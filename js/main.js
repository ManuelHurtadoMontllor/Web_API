async function buscarSuperheroe(event) {
    event.preventDefault();
    try{
        const searchTerm = document.getElementById('hero-search').value;
        // Aquí iría la lógica para buscar el superhéroe
        const response = await fetch(`https://superheroapi.com/api/104755cd0b5a6d27c1eef0c616c62ffd/search/${searchTerm}`);
        
        const datos = await response.json();
        for(const data of datos.results){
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
            document.getElementById('hero-results').appendChild(tarjeta);
        }
    } catch (error) {
        console.error('Error al buscar el superhéroe:', error);
    }
}