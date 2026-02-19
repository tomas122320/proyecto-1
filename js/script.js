//capturamos el formulario//
let formulario = document.getElementById("formulario");
//esuchar lo que suceda cuando se genere el evento submit//
formulario.addEventListener("submit",function(e){
    e.preventDefault();
    //voy a recuperar el valor del input
    let edad = document.getElementById("edad").value;
    //recuperar el parrafo
    let resultado = document.getElementById("resultado");
    //voy a trabajar con condicionales
    if (edad >= 18)(
        resultado.textContent="eres mayor de edad"
    )
    else(
        resultado.textContent="eres menor de edad"
    )
})
