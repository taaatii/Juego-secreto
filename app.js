let listaNumerosSorteados = [];
let numeroMaximo = 10;
let numeroSecreto;
let intentos = 1;


//muestra los nuemros que ya han salido
console.log(numeroSecreto);
//let titulo = document.querySelector('h1');
//esta variable es un objeto, deja de ser numeros comoen el anterior ejercicio. La forma de establecer conexion con los elementos del  document.
//quelyselector captura datos del js y atribuye a las variables
//let parrafo = document.querySelector('p');
//parrafo.innerHTML = "Indica un número del 1 al 10";
function asignarTextoElemento(elemento, texto) {
    let elementoHTML = document.querySelector(elemento);
    elementoHTML.innerHTML = texto;
    return 
    //retornar al numero secreto
}
    function verificarIntento () {
    let numeroUsuario = parseInt(document.getElementById('valorUsuario').value);
    // etiqueta input, es un elemento del DOM, y el valor que tiene es el que ha introducido el usuario
 //a ese input utilizamos parseInt que también lo utilizamos en el curso anterior para forzar a que nuestro input sea convertido en un número
// parseInt convierte un string a un número entero
//encerrar esto entre paréntesis para que se convierta en el parámetro de la función parseInt.    
console.log(intentos)
   if (numeroUsuario === numeroSecreto){
        asignarTextoElemento('p', `Felicidades, acertaste en ${intentos} ${intentos === 1 ? "intento" : "intentos"}`);
        document.getElementById('reiniciar').removeAttribute('disabled');
        //removeAttribute elimina el atributo disabled del botón reiniciar
    }else 
    if (numeroUsuario < numeroSecreto){
        asignarTextoElemento('p', 'El número secreto es mayor');
    }else {
        asignarTextoElemento('p', 'El número secreto es menor');
    }
    intentos++; 
    limpiarCaja();
    return
}
function limpiarCaja () {
    document.querySelector('#valorUsuario').value = '';
}
    // valorCaja es una variable que contiene el elemento input
    //selecciona el elemento con id valorUsuario y le asigna un valor vacío

    function generarNumeroSecreto () {
    asignarTextoElemento('h1', 'Juego del número secreto');
    let numeroGenerado = Math.floor(Math.random() * 10) + 1;
    //si el numero generado esta incuido en la lista 
    
    console.log(listaNumerosSorteados);
    console.log(numeroGenerado);
    //si ya sorteamos todos los nuemeros
    if (listaNumerosSorteados.length === numeroMaximo) {
        asignarTextoElemento('p', 'Ya se han sorteado todos los números');
    } else {

        if (listaNumerosSorteados.includes(numeroGenerado)) {
        return generarNumeroSecreto();
        //llama a la función de nuevo
        } else {
            listaNumerosSorteados.push(numeroGenerado);
            //si no esta incluido lo agrega a la lista
            return numeroGenerado;  
        }
    }    
}
function condicionesInciales() {
    asignarTextoElemento('h1', 'juego del número secreto');
    asignarTextoElemento('p', `Indica un número del 1 al ${numeroMaximo}`);
    numeroSecreto = generarNumeroSecreto();
    intentos = 1;
}

function reiniciarJuego() {
    limpiarCaja();
    condicionesInciales();
    document.querySelector('#reiniciar').setAttribute('disabled', 'true');

    //array/areglo sirve para agrupar datos y manipularlos sin necesidad de crear variables independientes se usa [] para idicar que es una variable estructurada
    //setAttribute establece el atributo disabled al botón reiniciar. se desactiva el boton mientras el juego iga y no haya acertado.
}
condicionesInciales();   