var cb = 0;

document.getElementById("cb").addEventListener('input', printValue);
function printValue(divId, value) {
	$("#"+divId).html(value);
}
printValue("cb", 0);

$("#sum").on('click', suma);
$("#dif").on('click', diferenta);
$("#inm").on('click', inmultire);
$("#div").on('click', divide);

function suma() {
    var n1 = parseInt($('#firstNumber').val());
    var n2 = parseInt($('#secondNumber').val());
    printValue("cb", n1 + n2);
}

function diferenta() {
    var n1 = parseInt($('#firstNumber').val());
    var n2 = parseInt($('#secondNumber').val());
    printValue("cb", n1 - n2);
}

function inmultire() {
    var n1 = parseInt($('#firstNumber').val());
    var n2 = parseInt($('#secondNumber').val());
    printValue("cb", n1 * n2);
}

function divide() {
    var n1 = parseInt($('#firstNumber').val());
    var n2 = parseInt($('#secondNumber').val());
    var res = (n2 !== 0) ? (n1 / n2) : "Eroare: Împărțire la 0";
    printValue("cb", res);
}