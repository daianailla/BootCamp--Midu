const jobsListingSection= document.querySelector('.jobs-listings')//elemento padre o contenedor

jobsListingSection.addEventListener('click', function(event){ //? es optional chaining por si no existe el elemento en el DOM
  const element = event.target 

  if (element.classList.contains('button-apply-job')){   //verificamos si el elemento clicado tiene la clase .button-apply-job
    element.textContent = '¡Aplicado!'
    element.classList.add('is-applied');
    element.disabled = true; 
  }
})

// - Comentarios con otros eventos interesantes

// otras formas de añadir eventos click a elementos
// recupera solo el primer boton que encuentre
// const boton = document.querySelector('.button-apply-job')
// console.log(boton) // null si no lo encuentra

// if (boton !== null) {
//   boton.addEventListener('click', function() {
//     boton.textContent = '¡Aplicado!'
//     boton.classList.add('is-applied')
//     boton.disabled = true
//   })
// }

// const botones = document.querySelectorAll('.button-apply-job')
// // devuelve un NodeList (array-like) con todos los botones que encuentre
// // o una lista vacia [] si no encuentra ninguno

//const botones = document.querySelectorAll('.button-apply-job');
//seleccionamos todos los botones con la clase .button-apply-job

// botones.forEach((boton) => {
//   //iteramos/recorremos todos los botones
//   boton.addEventListener("click", () => {
//     boton.textContent = "¡Aplicado!";
//     boton.classList.add("is-applied");
//     boton.disabled = true;
//   });
// });

// otra forma de añadir eventos click a elementos



