function test(){
    console.log(getFibonacci(1) === [0,1] ? "Passed" : "Failed");
    console.log(getFibonacci(5) === [1,1,2,3,5] ? "Passed" : "Failed");
    console.log(getFibonacci(0) === "not allowed" ? "Passed" : "Failed");
    console.log(getFibonacci(11) === [1,1, 2, 3, 5, 8, 13, 21, 34, 55, 89, 144, 233, 377, 610, 987, 1597] ? "Passed" : "Failed");
 }
 test ();

 console.log("reapelare test");
 test ();

 