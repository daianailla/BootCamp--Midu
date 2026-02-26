# Documentación del proyecto

Este documento explica paso a paso cómo funciona este proyecto web estático, pensado para una persona que está empezando en HTML, CSS y JavaScript. Incluye explicaciones claras, ejemplos prácticos y diagramas para visualizar el flujo de datos y la estructura.

---

## 1. Resumen general

- Este proyecto es una pequeña aplicación web estática que muestra ofertas/empleos usando archivos HTML, CSS y varios scripts JavaScript.
- Los datos de las ofertas se guardan en `data.json` y se cargan/dibujan en las páginas mediante `fetch-data.js` y otros scripts (`search.js`, `filters.js`, `main.js`).
- No requiere backend: puedes abrir `index.html` o servirlo con un servidor estático local.

---

## 2. Estructura de archivos (qué hace cada archivo)

- `index.html` — Página principal. Contiene la estructura básica HTML y referencia a los estilos y scripts.
- `empleos.html` — Página que probablemente muestra la lista de empleos (si el proyecto separa vistas).
- `styles.css` — Hoja de estilos principal: define colores, tipografías y el layout.
- `data.json` — Archivo con los datos (objetos que representan ofertas de trabajo).
- `fetch-data.js` — Script encargado de leer `data.json` (usando `fetch`) y entregar esos datos al resto de la aplicación.
- `main.js` — Punto de entrada que inicializa la app: puede usar las funciones de `fetch-data.js` y preparar la interfaz.
- `search.js` — Contiene la lógica para buscar o filtrar empleos según texto (por ejemplo, por título o empresa).
- `filters.js` — Implementa filtros adicionales (por ejemplo, por ubicación, jornada o tipo de empleo).
- `apply-button.js` — Controla el comportamiento del botón de aplicar (por ejemplo, abrir un formulario o marcar como aplicado).
- `devjobs-avatar-element.js` — Probablemente define un Web Component personalizado para mostrar avatares.

> Consejo: abre cada archivo en el editor y busca funciones con `function` o `const` para ver responsabilidades concretas.

---

## 3. Flujo de datos: cómo llega `data.json` a la pantalla

1. `index.html` carga `main.js` (u otro script de inicialización).
2. `main.js` llama a una función en `fetch-data.js` que hace `fetch('data.json')`.
3. La respuesta JSON se transforma con `response.json()` y se devuelve un arreglo de objetos.
4. Ese arreglo se pasa a funciones que renderizan HTML dinámico (por ejemplo, crear elementos `article`, `div` o usar templates) y se insertan en el DOM.
5. `search.js` y `filters.js` reciben el arreglo completo o una copia y aplican filtros/búsquedas, devolviendo subconjuntos que se re-renderizan.

Mermaid (diagrama simple del flujo de datos):

```mermaid
flowchart LR
  A[index.html] --> B[main.js]
  B --> C[fetch-data.js]
  C --> D[data.json]
  C -->|JSON| B
  B --> E[Funciones de render]
  E --> F[DOM (lista de empleos)]
  F --> G[search.js / filters.js]
  G --> F
```

---

## 4. Explicación de conceptos clave (para principiantes)

**HTML**
- HTML define la estructura de la página: encabezados (`<h1>`), secciones (`<section>`), botones (`<button>`), contenedores (`<div>`), etc.
- En este proyecto, `index.html` contiene contenedores vacíos (por ejemplo un `<div id="jobs-list">`) donde JavaScript inserta las ofertas.

**CSS**
- `styles.css` contiene reglas que seleccionan elementos por etiqueta, clase o id y definen estilos (colores, márgenes, tamaño de fuente).
- Aprende la relación entre clases en el HTML y las reglas en CSS. Ejemplo: si un elemento tiene `class="job-card"`, busca `.job-card { ... }` en `styles.css`.

**JavaScript**
- JavaScript añade comportamiento dinámico: carga datos, responde a interacciones y modifica el DOM.
- Funciones comunes que verás:
  - `fetch(...)` para obtener `data.json`.
  - `document.querySelector()` y `document.createElement()` para acceder y crear elementos del DOM.
  - `addEventListener('click', ...)` para reaccionar a clics en botones (como `apply` o `search`).

Pequeño ejemplo (pseudo-código) de cómo se renderiza una oferta:

```js
// obtener contenedor
const list = document.getElementById('jobs-list');

// por cada oferta
data.forEach(job => {
  const card = document.createElement('article');
  card.className = 'job-card';
  card.innerHTML = `\
    <h3>${job.title}</h3>\
    <p>${job.company}</p>\
    <button class="apply">Aplicar</button>`;
  list.appendChild(card);
});
```

---

## 5. Diagramas para entender la estructura visual

Diagrama de componentes y relaciones (Mermaid):

```mermaid
graph TD
  A[HTML] --> B[Contenedores vacíos]
  B --> C[JS: Renderizado dinámico]
  C --> D[CSS: Estilos aplicados]
  C --> E[Eventos: click, input]
  E --> C
```

---

## 6. Cómo ejecutar y probar localmente (forma simple)

Puedes abrir `index.html` directamente en tu navegador, pero algunos navegadores bloquean `fetch` desde archivos locales. La forma más segura es servir la carpeta con un servidor HTTP simple.

Si tienes Python instalado, abre una terminal en la carpeta del proyecto y ejecuta:

```bash
# Python 3
python3 -m http.server 8000
```

Abre `http://localhost:8000` en tu navegador y navega a `index.html`.

---

## 7. Ideas para practicar y extender el proyecto

- Añadir paginación: mostrar 5 ofertas por página.
- Añadir guardado local: permitir marcar ofertas como "favoritas" y guardarlas en `localStorage`.
- Mejorar la interfaz: cambiar colores en `styles.css` y observar los cambios.
- Añadir validaciones en los filtros y mostrar mensajes cuando no hay resultados.
- Reemplazar `data.json` por una petición real a una API remota para practicar CORS.

---

## 8. Glosario breve (términos para repasar)

- DOM: Document Object Model — la representación en memoria del HTML que puede modificar JS.
- `fetch`: API para realizar peticiones HTTP desde el navegador.
- `JSON`: formato de datos (JavaScript Object Notation).
- `localStorage`: almacenamiento local en el navegador para pequeños datos.

---

## 9. Recursos recomendados (en español)

- MDN Web Docs — JavaScript, HTML y CSS: https://developer.mozilla.org/es/
- Curso JS gratuito: https://javascript.info/
- CSS Tricks — guías y ejemplos: https://css-tricks.com/

---

## 10. Preguntas frecuentes rápidas

- ¿Dónde cambio colores? — en `styles.css`.
- ¿Cómo veo los datos? — abre `data.json` o mira la consola del navegador (F12) para errores de `fetch`.
- ¿Qué archivo toca para buscar? — `search.js`.

---

Si quieres, puedo:

- Añadir capturas (screenshots) o exportar los diagramas como imágenes para incrustar en el Markdown.
- Extraer fragmentos concretos de `search.js` y explicarlos línea por línea.
- Preparar una guía paso a paso para principiantes con ejercicios prácticos.

Dime qué prefieres y ajusto el documento.
