/* 
Como trabajar con JS
*************************************
-siempre capturamos elementos del DOM
-funciones para manejar eventos
-funciones para actualizar el DOM
-funciones para el manejo de datos

TIPS
*************************************
1. Usa let y const en lugar de var para declarar variables.
2. Usa nombres de variables descriptivos y en camelCase.
3. Usa funciones flecha para funciones anónimas.
4. Usa plantillas literales para concatenar cadenas.
5. Usa funciones pequeñas y específicas.

querySelector vs getElementById
*************************************
-getElementById es más rápido y específico para IDs.
-querySelector es más versátil y puede usar selectores CSS.
*/

/*capturamos los elementos del DOM que necesitamos*/

let pesoInpt=document.getElementById("peso");
let alturaInpt=document.getElementById("altura");
let nombreInpt=document.getElementById("nombre");
let limpiarBtn=document.getElementById("limpiar");
let calcularBtn=document.getElementById("calcularIMC");
let resultadoTxt=document.querySelector("#resultado");
let rangoTxt=document.getElementById("rango");

// addEventListener sirve para controlar eventos en los elementos del DOM
/* Eventos mas comunes
-click
-change
-input
-load
-scroll
-mouseover
-keydown
*/

// Cuando trabajamos con formularios, y tenemos botons (y no espe)


calcularBtn.addEventListener("click", function(event){
    // que es el event?
    // el event es un objeto que contiene informacion del evento que se disparo
    // logica para calcular el IMC
    event.preventDefault(); // previene el comportamiento por defecto del boton se usa solo en formularios
    let pesoValue= parseFloat( pesoInpt.value ); // convertir string a numero decimal
    let alturaValue= parseFloat( alturaInpt.value ); // convertir string a numero decimal
    if( isNaN(pesoValue) || isNaN(alturaValue) || alturaValue===0 ){ // validar que los valores sean numeros y que la altura no sea 0
        resultadoTxt.textContent="Por favor ingresa valores válidos para peso y altura."; // mostrar mensaje de error
        return; // salir de la funcion
    }
    let imc = pesoValue / (alturaValue * alturaValue); // formula del IMC
    resultadoTxt.textContent = `Tu IMC es ${imc.toFixed(2)}`; // mostrar resultado con 2 decimales
    // determinar el rango del IMC
    let rango="";
    if(imc<18.5){
        rango="Bajo peso";
    } else if(imc>=18.5 && imc<24.9){
        rango="Normal";
    } else if(imc>=25 && imc<29.9){
        rango="Sobrepeso";
    } else {
        rango="Obesidad";
    }
    rangoTxt.textContent=`Rango: ${rango}`; // mostrar rango
});

// addEventListener para el boton limpiar
limpiarBtn.addEventListener("click", function(){
    // Se ingresa la logica para limpiar los campos
    pesoInpt.value="";
    alturaInpt.value="";
    nombreInpt.value="";
    resultadoTxt.textContent="";
    rangoTxt.textContent="";

});




