let oculto = document.querySelectorAll(".oculto"); //array con toooodos los elementos que tengan oculto es decir los dos hero

function mostrarScroll(){
    let scrollTop = document.documentElement.scrollTop; //es la cantidad de cantidad de scroll c/vez que bajo, asi la detecto
    let i = 0;

    for(i = 0; i < oculto.length; i++){
        let alturaOculto = oculto[i].offsetTop; //reccoremos el array y con el offsettop tenemos la posicion vertical y voy viendo la altura
        if(alturaOculto - 220 < scrollTop){ 
            oculto[i].style.opacity = 1;
        }
    }
}
window.addEventListener('scroll',mostrarScroll)

let imgDibujo = document.querySelectorAll('.card img'); //selecciona todas las imagenes de las cards
let popup = document.querySelector('.popups-dibujos'); 
let imagenPopUp = document.querySelector('.popups-dibujos img'); 
let cruz = document.querySelector('.popups-dibujos span'); //cruz para cerrar

function cierrePopUp(){
    popup.style.display = "none";
};

imgDibujo.forEach(image => {
    image.addEventListener('click', () => { 
        popup.style.display = "block";
        imagenPopUp.src = image.getAttribute('src'); //se crea el url de la imagen 
    });
});

cruz.addEventListener('click', cierrePopUp);

let texto = document.querySelector(".texto-artistas-inspiran"); //texto de artisras que inspiran Xd

let figureNou = document.querySelector(".figureNou"); //figure de Nou, soulroho y alele
let figureSoulroho = document.querySelector(".figureSoulroho");
let figureAlele = document.querySelector(".figureAlele");

figureNou.addEventListener('mouseenter', ()=>{
    texto.textContent = "Artista que me encanta como enseña y los colores vibrantes que usa";
})
figureNou.addEventListener('mouseout', ()=>{
    texto.textContent = "Artistas que me inspiran";
})

figureSoulroho.addEventListener('mouseenter', ()=>{
    texto.textContent = "Artista que usa muy bien la perspectiva y genera rostros geniales";
})
figureSoulroho.addEventListener('mouseout', ()=>{
    texto.textContent = "Artistas que me inspiran";
})

figureAlele.addEventListener('mouseenter', ()=>{
    texto.textContent = "Artista que me gusta como pinta y el efecto que consigue con sus colores";
})
figureAlele.addEventListener('mouseout', ()=>{
    texto.textContent = "Artistas que me inspiran";
})

let botonLimpiar = document.getElementById("limpiar-campos");
botonLimpiar.addEventListener('click', () =>{
    alert("Se han limpiado todos los campos.");
});

//boton para subir
const boton_scrolltop = document.querySelector('.boton-scrolltop');
boton_scrolltop.addEventListener('click', ()=>{
    window.scrollTo(0,0);
})



