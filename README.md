# Buscador de superhéroes

Práctica de conexiones a una API desde una página web. El proyecto utiliza
[Superhero API](https://superheroapi.com/) para buscar personajes y mostrar
información sobre ellos.

## Estado del proyecto

La página incluye un formulario de búsqueda y una zona para los resultados. El
JavaScript realiza una petición `fetch` al endpoint de búsqueda y, si recibe
resultados, genera tarjetas con el nombre, el ID y las estadísticas de poder
(inteligencia, velocidad, durabilidad, poder y combate).

La práctica está en desarrollo. La petición y la presentación de resultados
todavía deben probarse con una respuesta válida de la API. El tratamiento de
errores y de búsquedas sin resultados también está pendiente.

## Diseño

La interfaz tiene un estilo minimalista inspirado en Nothing: tonos claros y
oscuros, detalles rojos y un patrón de puntos. El diseño se adapta a pantallas
pequeñas y contempla el uso con teclado.

## Tecnologías

- HTML
- CSS
- JavaScript (Fetch API)
- Superhero API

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

La búsqueda usa el formato de endpoint
`https://superheroapi.com/api/{token}/search/{nombre}`. Se necesita un token
válido de Superhero API; no se incluye aquí.

El token está actualmente escrito en `js/main.js`, por lo que queda visible
para cualquiera que inspeccione la página. No se debe publicar un token que se
considere secreto. En una aplicación pública, las credenciales deben mantenerse
en un servidor y no en el JavaScript del navegador.

El navegador puede bloquear la petición si la API no permite solicitudes
Cross-Origin (CORS). Abrir la página desde `file://` además puede producir un
origen `null`; usar Live Server elimina ese origen `null`, pero no puede
habilitar CORS en la API. En las pruebas actuales, Live Server tampoco llegó a
servir la página correctamente (`ERR_EMPTY_RESPONSE`), así que queda pendiente
verificar el acceso local y la petición a la API.