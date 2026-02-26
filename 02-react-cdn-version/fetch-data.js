const container = document.querySelector('.jobs-listings')



fetch("./data.json") /* el fetch es asíncrono, devuelve una promesa que se resuelve con la respuesta de la solicitud */
  .then((response) => {
    return response.json();
  })
  .then((jobs) => {
    jobs.forEach(job => {
      const article = document.createElement('article')
      article.className = 'job-listing-card'
      
      article.dataset.location = job.data.location
      article.dataset.nivel = job.data.nivel
      article.dataset.technology = job.data.technology
      article.dataset.category = job.data.category

      /* templeate state incorpora html con valores dinámicos */
      article.innerHTML = `<div> 
          <h3>${job.titulo}</h3>
          <small>${job.empresa} | ${job.ubicacion}</small>
          <p>${job.descripcion}</p>
        </div>
        <button class="button-apply-job">Aplicar</button>`

      container.appendChild(article) /* appendChild añade el article al contenedor padre de la 1era linea */
    })
  });