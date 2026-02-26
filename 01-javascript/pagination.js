

const RESULTS_PER_PAGE = 3

const container = document.querySelector('.jobs-listings')
const paginationContainer = document.getElementById('pagination')

let jobsData = []
let currentPage = 1
let totalPages = 0


fetch("./data.json") 
  .then((response) => {
    return response.json();
  })
  .then((jobs) => {
    jobsData = jobs
    totalPages = Math.ceil(jobsData.length / RESULTS_PER_PAGE)
    renderJobs()
    renderPagination()
   
  });

function renderJobs() {
  container.innerHTML = ''

  const startIndex = (currentPage - 1) * RESULTS_PER_PAGE
  const endIndex = startIndex + RESULTS_PER_PAGE
  const jobsToRender = jobsData.slice(startIndex, endIndex)

  jobsToRender.forEach(job => {
    const article = document.createElement('article')
    article.className = 'job-listing-card'
    
    article.dataset.location = job.data.location
    article.dataset.nivel = job.data.nivel
    article.dataset.technology = job.data.technology
    article.dataset.category = job.data.category

    /* templeate state incorpora html con valores dinámicos del data-fetch */
    article.innerHTML = `
        <h3>${job.titulo}</h3>
        <small>${job.empresa} | ${job.ubicacion}</small>
        <p>${job.descripcion}</p> `

    container.appendChild(article) 
  })
}       


function renderPagination() {
  paginationContainer.innerHTML = ''

  for (let i = 1; i <= totalPages; i++) {
    const button = document.createElement('button')
    button.textContent = i

    button.className = 'page-button'
    if (i === currentPage) {
      button.classList.add('active')
    }
    paginationContainer.appendChild(button)
    }




}

/* 🎯 Cómo debería funcionar la lógica correcta

La secuencia correcta mentalmente es:
1. Fetch trae datos
2. Guardo datos en jobsData
3. Calculo cuántas páginas hay
4. Renderizo trabajos
5. Renderizo botones (futuro)) */
