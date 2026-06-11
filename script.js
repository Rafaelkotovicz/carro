var carroSelecionado = document.getElementById("result");

var carroRed = document.getElementById("red");
var carroWhite = document.getElementById("white");

var btnCirculoRed = document.getElementById("vermelho");
var btnCirculoWhite = document.getElementById("branco");

var resetar = document.getElementById("resetar");
var acelerar = document.getElementById("acelerar");
var desacelerar = document.getElementById("desacelerar");

var btns = document.getElementsByClassName("btn");

var escalaWhite = 1;
var escalaRed = 1;

// ======================
// EVENTOS
// ======================

carroWhite.addEventListener("click", selectWhite);
carroRed.addEventListener("click", selectRed);

btnCirculoRed.addEventListener("click", selectRed);
btnCirculoWhite.addEventListener("click", selectWhite);

resetar.addEventListener("click", resetCar);

acelerar.addEventListener("click", acelerarCar);
desacelerar.addEventListener("click", desacelerarCar);

// ======================
// SELEÇÃO
// ======================

function selectRed(){

    document.body.style.backgroundColor = "red";
    document.body.style.color = "white";

    carroSelecionado.innerHTML = "Red";

    for(var btn of btns){
        btn.style.display = "block";
    }
}

function selectWhite(){

    document.body.style.backgroundColor = "white";
    document.body.style.color = "black";

    carroSelecionado.innerHTML = "White";

    for(var btn of btns){
        btn.style.display = "block";
    }
}

// ======================
// RESET
// ======================

function resetCar(){

    document.body.style.backgroundColor = "black";
    document.body.style.color = "white";

    carroSelecionado.innerHTML = "?";

    for(var btn of btns){
        btn.style.display = "none";
    }

    carroWhite.style.left = "205px";
    carroWhite.style.top = "60px";

    carroRed.style.right = "205px";
    carroRed.style.top = "60px";

    escalaWhite = 1;
    escalaRed = 1;

    carroWhite.style.transform = "scale(1)";
    carroRed.style.transform = "scale(1)";
}

// ======================
// ACELERAR
// sobe e diminui
// ======================

function acelerarCar(){

    // ======================
    // BRANCO
    // ======================

    if(carroSelecionado.innerHTML == "White"){

        // CAPTURA VALORES ATUAIS
        var leftAtual = parseInt(window.getComputedStyle(carroWhite).left);
        var topAtual = parseInt(window.getComputedStyle(carroWhite).top);

        // movimentação
        leftAtual += 2;
        topAtual -= 4;

        // limites
        if(topAtual < 15){
            topAtual = 15;
        }

        if(leftAtual > 240){
            leftAtual = 240;
        }

        // aplica
        carroWhite.style.left = leftAtual + "px";
        carroWhite.style.top = topAtual + "px";

        // diminui
        escalaWhite -= 0.03;

        if(escalaWhite < 0.7){
            escalaWhite = 0.7;
        }

        carroWhite.style.transform = `scale(${escalaWhite})`;
    }

    // ======================
    // VERMELHO
    // ======================

    if(carroSelecionado.innerHTML == "Red"){

        // CAPTURA VALORES ATUAIS
        var rightAtual = parseInt(window.getComputedStyle(carroRed).right);
        var topAtual = parseInt(window.getComputedStyle(carroRed).top);

        // movimentação
        rightAtual += 2;
        topAtual -= 4;

        // limites
        if(topAtual < 15){
            topAtual = 15;
        }

        if(rightAtual > 240){
            rightAtual = 240;
        }

        // aplica
        carroRed.style.right = rightAtual + "px";
        carroRed.style.top = topAtual + "px";

        // diminui
        escalaRed -= 0.03;

        if(escalaRed < 0.7){
            escalaRed = 0.7;
        }

        carroRed.style.transform = `scale(${escalaRed})`;
    }
}

// ======================
// DESACELERAR
// desce e aumenta
// ======================

function desacelerarCar(){

    // ======================
    // BRANCO
    // ======================

    if(carroSelecionado.innerHTML == "White"){

        // CAPTURA VALORES ATUAIS
        var leftAtual = parseInt(window.getComputedStyle(carroWhite).left);
        var topAtual = parseInt(window.getComputedStyle(carroWhite).top);

        // movimentação
        leftAtual -= 2;
        topAtual += 4;

        // limites
        if(topAtual > 70){
            topAtual = 70;
        }

        if(leftAtual < 170){
            leftAtual = 170;
        }

        // aplica
        carroWhite.style.left = leftAtual + "px";
        carroWhite.style.top = topAtual + "px";

        // aumenta
        escalaWhite += 0.03;

        if(escalaWhite > 1.15){
            escalaWhite = 1.15;
        }

        carroWhite.style.transform = `scale(${escalaWhite})`;
    }

    // ======================
    // VERMELHO
    // ======================

    if(carroSelecionado.innerHTML == "Red"){

        // CAPTURA VALORES ATUAIS
        var rightAtual = parseInt(window.getComputedStyle(carroRed).right);
        var topAtual = parseInt(window.getComputedStyle(carroRed).top);

        // movimentação
        rightAtual -= 2;
        topAtual += 4;

        // limites
        if(topAtual > 70){
            topAtual = 70;
        }

        if(rightAtual < 170){
            rightAtual = 170;
        }

        // aplica
        carroRed.style.right = rightAtual + "px";
        carroRed.style.top = topAtual + "px";

        // aumenta
        escalaRed += 0.03;

        if(escalaRed > 1.15){
            escalaRed = 1.15;
        }

        carroRed.style.transform = `scale(${escalaRed})`;
    }
}

// ======================
// TECLADO
// ======================

document.addEventListener("keydown", function(event){

    if(event.key == "ArrowUp"){
        acelerarCar();
    }

    if(event.key == "ArrowDown"){
        desacelerarCar();
    }

    if(event.key == "r" || event.key == "R"){
        resetCar();
    }
});