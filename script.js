function rolarDado(){

    let numero = Math.floor(Math.random() * 6) + 1;

    let dado = "";

    if(numero == 1){
        dado = "⚀";
    }
    else if(numero == 2){
        dado = "⚁";
    }
    else if(numero == 3){
        dado = "⚂";
    }
    else if(numero == 4){
        dado = "⚃";
    }
    else if(numero == 5){
        dado = "⚄";
    }
    else{
        dado = "⚅";
    }

    document.getElementById("resultado").innerHTML = dado;
}