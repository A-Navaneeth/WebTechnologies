//named functions
for(let functionCallTimes=1;functionCallTimes<=10;functionCallTimes++){
    namedfunction();
}
function namedfunction(){
    console.log("NamedFunction.");
}

// function without parameters and without return value
function toProductTwoNumbers(){
    let numberOne=10,numberTwo=20;
    let productValue=numberOne*numberTwo;
    console.log(productValue);
}
toProductTwoNumbers();

// function with parameters and without return value
function toProductThreeNumbers(numberOne,numberTwo,numberThree){
    let productValue=numberOne*numberTwo*numberThree;
    console.log(productValue);
}
toProductThreeNumbers(10,20,30);
toProductThreeNumbers(40,50,60);
toProductThreeNumbers(70,80,90);

// function with parameters and with return value
function toSquareRadius(radius){
    let squaredRadius=radius*radius;
    return squaredRadius;
}
function toFindAreaOfCircle(){
    const piValue=3.142;
    let areaOfCircle=piValue*toSquareRadius(6.5);
    return areaOfCircle;
}
document.getElementById("circle_area_heading").innerText="Area of circle is : "+parseInt(toFindAreaOfCircle())+"cm";
document.getElementById("cricle_area_function_paragraph").innerText=toFindAreaOfCircle;