var numero;
var tabla = "";

numero = parseInt(
prompt("Ingrese un número del 1 al 12")
);

if(numero >= 1 && numero <= 12){

    for(var i = 1; i <= 12; i++){

        tabla = tabla + numero + " x " + i +
        " = " + (numero * i) + "<br>";

    }

    document.getElementById("resultado").innerHTML =
    tabla;

}
else{

    document.getElementById("resultado").innerHTML =
    "Ingrese un número entre 1 y 12";

}