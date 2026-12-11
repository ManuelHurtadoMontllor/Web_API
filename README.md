# Buscador de superhéroes

Práctica de conexiones a una API desde una página web. El proyecto utiliza
[el conjunto de datos Superhero API de akabab](https://akabab.github.io/superhero-api/api/all.json)
para buscar personajes y mostrar información sobre ellos.

## Estado del proyecto

La página incluye un formulario de búsqueda y una zona para los resultados.
JavaScript descarga la lista JSON una vez y filtra los personajes por nombre
(sin distinguir mayúsculas), por ID exacto, por editorial o por alineación.
Estos criterios se pueden combinar, y también se puede buscar solo con filtros.
Los resultados se muestran en tarjetas desplegables. El resumen muestra el nombre, una miniatura y el ID;
al abrirlo aparecen la imagen, el slug, las estadísticas de poder, la
apariencia, la biografía, el trabajo y las conexiones. Los campos ausentes se
indican como "No disponible".

La interfaz muestra mensajes de estado para búsquedas sin coincidencias y
errores al cargar los datos.

## Diseño

La interfaz tiene un estilo minimalista inspirado en Nothing: tonos claros y
oscuros, detalles rojos y un patrón de puntos. El diseño se adapta a pantallas
pequeñas y contempla el uso con teclado.

## Tecnologías

- HTML
- CSS
- JavaScript (Fetch API)
- JSON de Superhero API (akabab)

No se necesitan dependencias de npm para esta versión.

## Estructura

```text
Manuel_Hurtado_WebAPI/
├── index.html
├── diseno.html
├── README.md
├── css/
│   └── estilos.css
├── js/
│   └── main.js
├── img/
└── capturas/
```

## Cómo abrir el proyecto

1. Abre la carpeta `Manuel_Hurtado_WebAPI` en Visual Studio Code.
2. En el explorador de archivos, haz clic derecho en `index.html`.
3. Selecciona **Open with Live Server**.

También se puede abrir el archivo directamente en el navegador para revisar el
diseño. Para probar peticiones `fetch`, es preferible usar un servidor local.

## API y CORS

La aplicación obtiene la lista completa desde
`https://akabab.github.io/superhero-api/api/all.json`. El recurso permite
peticiones desde otros orígenes (CORS) y no requiere token. La promesa de
descarga se conserva en memoria para reutilizar los datos en búsquedas
posteriores, sin volver a solicitar el JSON cada vez.

Al ser un archivo estático con todos los personajes, la primera petición
descarga la lista completa y el filtrado por nombre o ID se realiza en el
navegador.