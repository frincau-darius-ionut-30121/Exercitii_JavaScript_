var fibonacci = 0;

 function printValue(divId, value){
 document.getElementById(divId).innerHTML = value;
 }
	printValue("fibonacci", 0);

function getFibonacci(n) {
    if (typeof n !== 'number' || isNaN(n) || n < 1 || n > 10) {
        return "not allowed";
    }
    if (n === 1) return [1];
    var fib = new Array(n);
    fib[0] = 1;
    fib[1] = 1;
    for (var i = 2; i < n; i++) {
        fib[i] = fib[i - 1] + fib[i - 2];
    }
    return fib;
}