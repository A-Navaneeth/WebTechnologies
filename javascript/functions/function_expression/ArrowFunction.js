// Arrow function
let arrowFunction=()=>console.log("ArrowFunction.");
for(let functionCallTimes=1;functionCallTimes<=500;functionCallTimes++)arrowFunction();
arrowFunction();

//function without parameter and without return type
let toFindAreaOfSquare=()=>{
    let side=100;
    console.log(side*side);
}
toFindAreaOfSquare();

//function with parameter and without return type
let toCalculateAreaOfSquare=side=>console.log(side*side);
toCalculateAreaOfSquare(20);

//function with parameter and with return type
let toSquareNumber=number=>{return number*number};
document.getElementById("squared_number_heading").innerText="SquaredNumber : "+toSquareNumber(25);
document.getElementById("squared_number_operational_code").innerText=toSquareNumber;