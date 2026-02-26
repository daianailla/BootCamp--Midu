class DevJobsAvatar extends HTMLElement {
  constructor() {
    super(); /* Es el método que llama al constructor de la clase padre HTMLElement */

    this.attachShadow({ mode: 'open' }); /* attachShadow crea un shadow DOM para el componente, lo que encapsula su estilo y estructura */
  }

  createURL(service, username) {
    return `https://unavatar.io/${service}/${username}`;
  }

  render(){
    const service = this.getAttribute('service')?? 'github';
    const username = this.getAttribute('username')?? 'daianailla';
    const size = this.getAttribute('size') ?? '24';

    const url = this.createURL(service, username);

    this.shadowRoot.innerHTML = `
    <style>
        img {
        width: ${size}px;
        height: ${size}px;
        border-radius: 9999px;
        }
    </style>
    <img src="${url}"
    alt="Avatar Icon de ${username}"
    class="avatar"
    
    />
  `;      
  }


connectedCallback() { /* connectedCallback se llama cuando el elemento se añade al DOM */
    this.render();
}

}

/* Definimos el nuevo componente personalizado 'devjobs-avatar' */

customElements.define('devjobs-avatar', DevJobsAvatar); /* primer argumento es el nombre del nuevo elemento (debe contener un guion) y el segundo es la clase que define su comportamiento */

