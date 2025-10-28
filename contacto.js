(() => { //validacion de bootstrap
  'use strict'
  const forms = document.querySelectorAll('.needs-validation')
  let titulo = document.querySelector(".h3-formulario")
  let contenedorBienvenida = document.querySelector(".contenedor-bienvenida")

  forms.forEach(form => { //loop para que se realice la validacion hasta que se llenen los campos y sean validos
    form.addEventListener('submit', event => {
      if (!form.checkValidity()) {
        event.preventDefault()
        event.stopPropagation()
        alert("Debes agregar datos al formulario", "danger");
        
      }
      else{
        event.preventDefault()
        let nombrePersona = obtencionDatos()
        form.style.display = "none";
        contenedorBienvenida.style.display = "block";
        titulo.textContent = "Muchas gracias por responder " + nombrePersona[0] +" "+ nombrePersona[1] + ", me pondré en contacto contigo lo más pronto posible. Nos vemos";
      }
      form.classList.add('was-validated')
    }, false)
  })
})()
form.style.display="block";

function obtencionDatos(){
  const inputPrimerNombre = document.getElementById("PrimerNombre").value;
  const inputSegundoNombre = document.getElementById("SegundoNombre").value;
  const inputEmail = document.getElementById("inputEmail").value;
  let nombres = [inputPrimerNombre, inputSegundoNombre];

  if(inputPrimerNombre && inputSegundoNombre && inputEmail){
    alert("Los datos se han enviado correctamente. ¡Muchas gracias!")
    return nombres;
  }
}



