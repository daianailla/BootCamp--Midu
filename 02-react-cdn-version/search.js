const container = document.querySelector(".jobs-listings");
const imput = document.getElementById("search-imput");
const mensaje = document.getElementById("mensaje"); // ✅ Agrega esta línea

let jobsData = [];

fetch("./data.json") /* fetch es asíncrono */
  .then((response) => response.json())
  .then((data) => {
    jobsData = data; // 1️⃣ guardo el estado
    renderJobs(jobsData); // 2️⃣ primer render
  })
  .catch((error) => {
    console.error("Error al cargar los datos", error);
  });

function renderJobs(jobs) {
  container.innerHTML = ""; // Limpiar el contenedor antes de renderizar
console.log(jobs) 
  jobs.forEach((job) => {
    const article = document.createElement("article"); //ERROR: mostrar o ocultar empleos
    article.className = "job-listing-card";

    article.dataset.location = job.data.location;
    article.dataset.nivel = job.data.nivel;
    article.dataset.technology = job.data.technology;
    article.dataset.category = job.data.category;

    /* templeate state incorpora html con valores dinámicos del data-fetch */
    article.innerHTML = `
            <div> 
            <h3>${job.titulo}</h3>
            <small>${job.empresa} | ${job.ubicacion}</small>
            <p>${job.descripcion}</p>
            </div>
            <button class="button-apply-job">Aplicar</button>
            `;
    container.appendChild(
      article,
    ); /* appendChild añade el article al contenedor padre de la 1era linea */
  });
}

imput.addEventListener("input", function (event) {
  /* 1- escuchamos el evento input */
  const searchTitle =
    event.target.value.toLowerCase(); /* 2- recuperamos el value del input y lo pasamos a minúsculas */

  const filteredJobs = jobsData.filter((job) => {
    return job.titulo.toLowerCase().includes(searchTitle);
  });

  renderJobs(filteredJobs);
  mensaje.textContent = `Mostrando ${filteredJobs.length} de ${jobsData.length} ofertas`;
});
renderJobs(jobsData);
