function aumentar() {
    document.getElementById("texto").style.fontSize = "50px";
    document.getElementById("texto").style.color = "#ff0000ff";
}
function diminuir() {
    document.getElementById("texto").style.fontSize = "16px";
    document.getElementById("texto").style.color = "#000000ff";
}
function ligar() {
    document.getElementById("lampada").src = "img/Acesa.png";
}

function desligar() {
    document.getElementById("lampada").src = "img/Apagada.png";
}