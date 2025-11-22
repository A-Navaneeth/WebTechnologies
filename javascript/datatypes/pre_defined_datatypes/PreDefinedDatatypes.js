//pre-defined datatypes
//number
var numberOne=20;
console.log(numberOne,typeof numberOne);//20 'number'
let academicCGPA=8.7;
console.log(academicCGPA,typeof academicCGPA);//8.7 'number'

//string
var courseName="JavaScript";
console.log(courseName,typeof courseName);//"javaScript" string
let domainName='WebDevelopment';
console.log(domainName,typeof domainName);//'WebDevelopment' string

//boolean
let isUsernameValid=true;
console.log(isUsernameValid,typeof isUsernameValid);//true 'boolean'
let isSunSetEast=false;
console.log(isSunSetEast,typeof isSunSetEast);//false 'boolean'

//undefined
let repeatativeCount=undefined;
console.log(repeatativeCount,typeof repeatativeCount);//undefined 'undefined'

//null
var password=null;
console.log(password,typeof password);//null 'object'

//bigint
let gPayTransactionID=234567234581234565n;
console.log(gPayTransactionID,typeof gPayTransactionID);//234567234581234565n 'bigint'
let phonePeTransactionID=987654321234567898n;
console.log(phonePeTransactionID,typeof phonePeTransactionID);//987654321234567898n 'bigint'

//symbol
var username=Symbol("username");
console.log(username,typeof username);//Symbol(username) 'symbol'
var password=Symbol("password");
console.log(password,typeof password);//Symbol(password) 'symbol'

//clarity
console.log(10==10.0);//true
console.log("java"=="java");//true
console.log(true==false);//false
console.log(null==undefined);//true
console.log(gPayTransactionID==phonePeTransactionID);//false
console.log(username==password);//false
console.log(typeof typeof typeof typeof typeof 5);