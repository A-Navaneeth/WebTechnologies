// Anonymous Function
let number=10;
let anonymousFunction=function(){
    console.log("AnonymousFunction");
}
for(let functionCallTimes=1;functionCallTimes<=5;functionCallTimes++){
    anonymousFunction();
}
anonymousFunction();

// function without retrun type and without parameters
let toDoubleNumber=function(){
    let number=10;
    let doubledNumber=number*2;
    console.log(doubledNumber);
}
toDoubleNumber();

// function without retrun type and with parameters
let toFindAreaOfRightAngledTriangle=function(base, height){
    let areaOfRightAngledTriangle=0.5*base*height;
    console.log(areaOfRightAngledTriangle);
}
toFindAreaOfRightAngledTriangle(10,15);

// function with retrun type and with parameters
let toFindAreaOfRectangle=function(length,breadth){
    let areaOfReactangle=length*breadth;
    return areaOfReactangle;
}
document.getElementById("rectangle_area_heading").innerText="Rectangle Area is : "+parseInt(toFindAreaOfRectangle(10,20))+"cm";
document.getElementById("rectangle_area_operational_code").innerText=toFindAreaOfRectangle;