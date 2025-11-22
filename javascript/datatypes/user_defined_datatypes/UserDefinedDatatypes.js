//User-defined datatypes
//javascript components:object

//Number():number
//new Number():NumberObject
var numberObject=new Number(10);//boxing
console.log(numberObject,typeof numberObject);
var number=numberObject.valueOf();//unboxing
console.log(number,typeof number);

//String():string
//new String():StringObject
var stringObject=new String("java");//boxing
console.log(stringObject,typeof stringObject);
var string=stringObject.valueOf();//unboxing
console.log(string,typeof string);

//Boolean():boolean
//new Boolean():BooleanObject
var booleanObject=new Boolean(true);//boxing
console.log(booleanObject,typeof booleanObject);
var boolean=booleanObject.valueOf();//unboxing
console.log(boolean,typeof boolean);

//Array():ArrayObject
//new Array():ArrayObject
var courses=Array("Java","JavaScript");
console.log(courses,typeof courses);
var colors=new Array("red","blue");
console.log(colors,typeof colors);

//BigInt():bigint
var gPayTransactionID=BigInt(12345678993234568923n);
console.log(gPayTransactionID,typeof gPayTransactionID);
var gPayTransactionID=BigInt(345678432345678345678n);
console.log(gPayTransactionID, typeof gPayTransactionID);

//Symbol():symbol
var username=Symbol("username");
console.log(username,typeof username);
var username=Symbol("username");
console.log(username,typeof username);

//clarity
console.log(new Number(10),typeof new Number(10));
console.log(new String("java"),typeof new String("java"));
console.log(new Boolean(true),typeof new Boolean(true));
console.log(new Array("Java","JavaScript"),typeof new Array("Java","JavaScript"));
console.log(10,typeof 10);//10 'number'
console.log("java",typeof "java");//java string
console.log(true,typeof true);//true 'boolean'