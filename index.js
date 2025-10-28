const carrusel = document.querySelector(".carousel");

function ponerOpacidad(){
    carrusel.style.opacity = "0.9";
    carrusel.style.transition = "0.3s";
}

function sacarOpacidad(){
    carrusel.style.opacity = "1";
    carrusel.style.transition = "0.3s";
}
carrusel.addEventListener('mouseleave', ponerOpacidad) //cuando no tenga el mouse que tenga opacidad
carrusel.addEventListener('mouseenter', sacarOpacidad) //que cuando ponga el mouse la persona, se quite pa que vea el diseño bien :3


let tarjetaDerechaArriba = document.querySelector(".card-derecha-arriba");
let tarjetaDerechaAbajo = document.querySelector(".card-derecha-abajo");

function cambiarColor(){
    tarjetaDerechaArriba.classList.add('animada'); //le agrego este atributo cuando pase el mouse
    tarjetaDerechaAbajo.classList.add('animada');
}

function devolverColor(){
    tarjetaDerechaArriba.classList.remove('animada'); //se lo quito cuando lo vaya a sacar
    tarjetaDerechaAbajo.classList.remove('animada');
}
tarjetaDerechaArriba.addEventListener('mouseenter', cambiarColor);
tarjetaDerechaAbajo.addEventListener('mouseenter', cambiarColor);
tarjetaDerechaArriba.addEventListener('mouseleave', devolverColor);
tarjetaDerechaAbajo.addEventListener('mouseleave', devolverColor);


//cambio de imagenes aside o dios mio
let imagenesA1 = ["img/huntressMask.jpeg","img/perritoPorcelana.jpeg", "img/PikachuPorcelana.jpeg"];
let imagenesA2 = ["img/floresCrochet.jpeg", "img/kittyCrochet.jpeg", "img/KuromiCrochet.jpeg"];
let imagenesA3 = ["img/uñas2.jpeg", "img/uñas3.jpeg", "img/Esmaltado.jpeg"];

let img_seleccionada1 = document.querySelector(".img-manualidad1"); //se seleccionan la imagen a cambiar
let img_seleccionada2 = document.querySelector(".img-manualidad2");
let img_seleccionada3 = document.querySelector(".img-manualidad3");

let contador = 0;

function cambioImg (){
    img_seleccionada1.src = imagenesA1[contador]; //inicializadas las imagenes en la priemra posicion con el fin de recorrer el array
    img_seleccionada2.src = imagenesA2[contador];
    img_seleccionada3.src = imagenesA3[contador];

    contador++;
    if (contador >= imagenesA1.length) {
        contador = 0;
    }
}

setInterval(cambioImg, 3000);


let botonComisiones = document.querySelector(".boton-comisiones");
let imagenesCards = document.querySelectorAll(".card-img-top-index");

let imagenesAntes = ["img/chibi-comision.jpg", "img/perritos2-comision.jpg", "img/cuerpo-medio.jpg"];
let imagenesDespues = ["img/chibi2.jpeg", "img/Perritos.jpeg", "img/cuerpo-medio2.jpeg"];
let mostrar = true;

botonComisiones.addEventListener('click', () =>{ //cuando haga click si el mostrar es true (o sea si ledio click al boton)
    let i = 0;
    if(mostrar){ //si el mostrar es
            imagenesCards.forEach((img, i) =>{ //por c/img de las cards
                img.src = imagenesDespues[i];
        });
        botonComisiones.textContent = "Volver a las anteriores";  //modifico el texto :3
    }
    else{
            imagenesCards.forEach((img, i) =>{ //recorremos todo el array y a la etiqueta de img que va dependiendo de i
                img.src = imagenesAntes[i]; //asignamos el url a la imagen
        });
        botonComisiones.textContent = "Muéstrame otras opciones";
    }
    mostrar = !mostrar;
});

Number.prototype.pad = function(n) {
    for (var r = this.toString(); r.length < n; r = 0 + r);
    return r;
};

function updateClock() {
    var now = new Date();
    var milli = now.getMilliseconds(),
        sec = now.getSeconds(),
        min = now.getMinutes(),
        hou = now.getHours(),
        mo = now.getMonth(),
        dy = now.getDate(),
        yr = now.getFullYear();
    var months = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
    var tags = ["mon", "d", "y", "h", "m", "s", "mi"],
        corr = [months[mo], dy, yr, hou.pad(2), min.pad(2), sec.pad(2), milli];
    for (var i = 0; i < tags.length; i++)
        document.getElementById(tags[i]).firstChild.nodeValue = corr[i];
}

function initClock() {
    updateClock();
    window.setInterval("updateClock()", 1);
}

//////////////////////////////////////////////7
const apiKey = "live_XjcRBmUiPV5h5mClm79BvT6uPJ2WRKenDIkUfJGW2ESa95M6TgA5P5c2ZB1ve54i";
let cardGato = document.querySelector('#gatos');
let botonGatos = document.querySelector(".botoncito-gato");
let pulsado = false;

let listaDeGatos = [];
let i = 0;

function mostrarGatos(){
    if(listaDeGatos.length === 0){
        fetch("https://api.thecatapi.com/v1/images/search?limit=10&breed_ids=siam&api_key=live_XjcRBmUiPV5h5mClm79BvT6uPJ2WRKenDIkUfJGW2ESa95M6TgA5P5c2ZB1ve54i")
        .then(response =>{
            if(!response.ok){
                throw new Error("ERROR. No se pudo cargar los datos correctamente.");
            }
            return response.json();
        })
        .then(data => {
            listaDeGatos = data;
            i = 0;
            cargarDatos();
        })
        .catch(error =>{
            cardGato.innerHTML = `<p style="text-align:center;"> Lo siento, no puedo mostrarte el gato porque ha ocurrido algun error con la API </p> `;
            console.log("ERROR: "+error)
        });
    }
    else {
        mostrarMasGatos()
    }
}

function cargarDatos(){
    const gato = listaDeGatos[i]; //el gato como tal
    cardGato.innerHTML = "";

    const imagen =  document.createElement("img");
    imagen.src = gato.url;
    imagen.className = "card-img-top imagen-gato";

    const card = document.createElement("div");
    card.className = "text-center";

    card.appendChild(imagen);

    if(!gato.breeds || gato.breeds.length === 0){  //por si no llegase a tener raza o si llegase a quedar vacio el array de gatos
        cardGato.innerHTML += `<p>Raza no especificada</p>`;
        cardGato.appendChild(card);
        return;
    }

    const razaInfo = gato.breeds[0]; //acceso a las razas que son 3 las que me da la api
    card.innerHTML += `
    <h5 class="titulo-card">Raza: ${razaInfo.name} </h5>
    <p class="descripcion-card">
        Origen: ${razaInfo.origin} <br>
        Temperamento: ${razaInfo.temperament} <br>
        Nivel de Afecto: ${razaInfo.affection_level} <br>
        Nivel de Energía: ${razaInfo.energy_level} <br>
        Descripcion: ${razaInfo.description} <br>
    </p>`;

    cardGato.appendChild(card);
    if(pulsado == false){
        botonGatos.textContent = "Asi que deseas ver otro gato... Está bien regalaré otro más, así que haz click aqui para ver otro";
        pulsado = true
        return pulsado
    }
    else{
        botonGatos.textContent = "Ya viste el gato del dia de hoy";
        botonGatos.disabled = true;
    }
}

function mostrarMasGatos (){
    i = (i+1) % listaDeGatos.length; //por si a caso, para que no se pase
    cargarDatos();
}

botonGatos.addEventListener('click', mostrarGatos);