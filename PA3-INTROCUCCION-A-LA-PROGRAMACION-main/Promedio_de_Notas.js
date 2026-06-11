var suma = 0;

var contador = 0;

var nota;

var notas = "";

nota = parseInt(
prompt("Ingrese una nota (-1 para terminar)")
);

while(nota != -1){

    if(nota >= 0 && nota <= 20){

        suma = suma + nota;

        contador++;

        notas = notas + nota + " ";

    }

    nota = parseInt(
    prompt("Ingrese otra nota (-1 para terminar)")
    );

}

document.getElementById("estado").innerHTML =

"Notas ingresadas: " + notas +

"<br><br>Suma: " + suma +

"<br>Cantidad de Notas: " + contador;

if(contador > 0){

    document.getElementById("resultado").innerHTML =

    "Promedio Final: " +

    (suma / contador);

}
else{

    document.getElementById("resultado").innerHTML =

    "No se ingresaron notas";

}