

const filter = document.querySelector('#filter-location')
const mensaje = document.querySelector('#filter-selected-value')
/* ese filter es el select del html, esta en el id del span en empleos.html */

filter.addEventListener('change', function () {
  const jobs = document.querySelectorAll('.job-listing-card')

  const selectedValue = filter.value
  
  if (selectedValue) {
    mensaje.textContent = `Has seleccionado: ${selectedValue}`
  } else {
    mensaje.textContent = ''
  }
jobs.forEach(job => { /* recorremos cada empleo para mostrar u ocultar según el filtro */
    const location = job.getAttribute('data-location')
 /* para verificar que el valor del data-location se recupera correctamente */
    const isShown = selectedValue === '' || selectedValue === location
    job.classList.toggle('is-hidden', isShown === false)
  })

})
 /*Falta agregar los otros dos filtros (nivel, tipo de contrato y tecnología)*/

const filterNivel = document.querySelector('#filter-experience-level')
const filterTechnology = document.querySelector('#filter-technology')

filterNivel.addEventListener('change', function () {
  const jobs = document.querySelectorAll('.job-listing-card')
  const selectedValue = filterNivel.value

  if (selectedValue) {
    mensaje.textContent = `Has seleccionado: ${selectedValue}`
  } else {
    mensaje.textContent = ''
  }

  jobs.forEach(job => {
    const nivel = job.getAttribute('data-nivel')
    const isShown = selectedValue === '' || selectedValue === nivel
    job.classList.toggle('is-hidden', isShown === false)
  })
})

filterTechnology.addEventListener('change', function () {
  const jobs = document.querySelectorAll('.job-listing-card')
  const selectedValue = filterTechnology.value

  if (selectedValue) {
    mensaje.textContent = `Has seleccionado: ${selectedValue}`
  } else {
    mensaje.textContent = ''
  }

  jobs.forEach(job => {
    const technology = job.getAttribute('data-technology')
    const isShown = selectedValue === '' || selectedValue === technology
    job.classList.toggle('is-hidden', isShown === false)
  })
})  