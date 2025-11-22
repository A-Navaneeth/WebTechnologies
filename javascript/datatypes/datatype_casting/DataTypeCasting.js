//datatype casting
// implicit type casting
let numberOne="10";
let numberTwo=2;
console.log(numberOne+numberTwo,typeof (numberOne+numberTwo));
console.log(numberOne-numberTwo,typeof (numberOne-numberTwo));
console.log(numberOne*numberTwo,typeof (numberOne*numberTwo));
console.log(numberOne/numberTwo,typeof (numberOne/numberTwo));

// explicit datatype casting
//any datatype to number datatype
//Number(anyData):number
let scienceMark="96";
let socialMark=91;
let averageMark=(scienceMark+socialMark)/2;
console.log(averageMark,typeof averageMark);
let isUsernameValid=true;
console.log(Number(isUsernameValid),typeof Number(isUsernameValid));
let isPasswordValid=false;
console.log(Number(isPasswordValid),typeof Number(isPasswordValid));
let waterBottleQuantity="2litres";
console.log(Number(waterBottleQuantity),typeof Number(waterBottleQuantity));

//parseInt(string):number
let oilPacketQuantity="2L";
console.log(parseInt(oilPacketQuantity),typeof parseInt(oilPacketQuantity));

//parseFloat(string):number
let academicCGPA="8.76CGPA";
console.log(parseFloat(academicCGPA),typeof parseFloat(academicCGPA ));

//any datatype to string datatype
// String(anyData):string
var mobileNumber=9876543210;
console.log(String(mobileNumber),typeof String(mobileNumber));
var isSunRiseWest=false;
console.log(String(isSunRiseWest),typeof String(isSunRiseWest));

//toString():string
var mobileNumber=1234567890;
console.log(mobileNumber.toString(), typeof mobileNumber.toString());
var isSunriseEast=true;
console.log(isSunriseEast.toString(),typeof isSunriseEast.toString());

//any datatype to boolean datatype
//Boolean(anyData):boolean
let username="";
console.log(Boolean(username),typeof Boolean(username));