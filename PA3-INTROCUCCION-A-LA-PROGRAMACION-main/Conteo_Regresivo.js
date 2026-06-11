var segundos;

segundos = parseInt(
prompt("Ingrese los segundos para iniciar la cuenta regresiva")
);

if(segundos > 0){

    iniciar();

}
else{

    document.getElementById("contador").innerHTML =
    "Ingrese un número mayor que 0";

}

function iniciar(){

    document.getElementById("contador").innerHTML =
    segundos;

    if(segundos > 0){

        segundos--;

        setTimeout(iniciar,1000);

    }
    else{

        document.getElementById("contador").innerHTML =
        "¡LANZAMIENTO!";

    }

}