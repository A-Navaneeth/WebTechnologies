// array object
let studentRollNumber=101;
let studentName="SaiRam";
let studentAge=21;
// variables limitations: variables can only store one data at a time, it cannot store multiple data
// and even if we create multiple variables to store multiple data, the code gets elongated. So we go for array object.

// array literals([elements]):object
let studentRollNumbers=[101,102,103,104,105];
let studentNames=["Sai","Ram","SaiRam"];
let studentAges=[21,23,24,20,22];
let studentInformations=["SaiRam",23,101,false,true,123456789098765432234n];
console.log(studentInformations,typeof studentInformations);

// empty array literals:object
let colors=[]; // 0
colors[0]="red";
colors[1]="green";
colors[2]="blue";
colors[5]="yellow";
console.log(colors,typeof colors);
console.log(colors[3]); // undefined

// Array():object
let courses=Array();
console.log(courses,typeof courses);

// Array(arrayLength):object
let courseNames=Array(5);
courseNames[0]="Java";
courseNames[1]="JavaScript";
courseNames[2]="Python";
courseNames[3]="SQL";
courseNames[4]="CoreJava";
courseNames[5]="HTML";
courseNames[6]="CSS";
console.log(courseNames,typeof courseNames);

// Array(elements):object
let bagBrands=Array("skyBags","WildCraft","AmericanTourister","VIP");
console.log(bagBrands,typeof bagBrands);

// new Array():object
let laptopBrands=new Array();
console.log(laptopBrands,typeof laptopBrands);

// new Array(arrayLength):object
let shoes=new Array(3);
shoes[0]="Sparx";
shoes[1]="Bata";
shoes[2]="Nike";
shoes[3]="Adidas";
console.log(shoes,typeof shoes);

// new Array(elements):object
let classRoomNumbers=new Array(201,202,203,204,205);
console.log(classRoomNumbers,typeof classRoomNumbers);

// array objects mutablility (mutable)
shoes[2]="Skechers";
console.log(shoes);

// array objects iterability (iterable)
for(let shoesIndex=0;shoesIndex<=shoes.length-1;shoesIndex++){
    console.log(shoes[shoesIndex]);
}