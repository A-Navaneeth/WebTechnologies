// array object functions

// length:number
// indexOf(element):index
// indexOf(element,fromIndex):index
// lastIndexOf(element):lastIndex
// lastIndexOf(element,fromIndex):lastIndex

// reverse():reversedArray
let colors=["red","green","blue"];
console.log(colors.reverse());

// slice(startIndex,endIndex):subArray
// splice(startIndex,deleteCount):removedsubArray
console.log(colors.splice(0,1));
console.log(colors);

// join():string
// join(separator):string
let course=["HTML","CSS","JS"];
console.log(course.join());
console.log(course.join("_"));
// toString():string
console.log(course.toString().replaceAll(","," | "));

// push(elements):length
let javaSubjectLists=["Java"];
console.log(javaSubjectLists.push("JavaLibraray","JavaDSA"));
console.log(javaSubjectLists);
// pop():removedLastElement
console.log(javaSubjectLists.pop());

// unShift(elements):length
let randomPersonName=["Iyer"];
console.log(randomPersonName.unshift("Chinnaswamy","Muthuswamy","VenuGopala"));
console.log(randomPersonName);
// shift():removedFirstElement
console.log(randomPersonName.shift());
console.log(randomPersonName);

// fill(fillElement,startIndex,endIndex):filledString
let emptyArrayObject=new Array();
console.log(emptyArrayObject);
console.log(emptyArrayObject.fill("CoreJava",0,4));
console.log(emptyArrayObject.fill("CoreJava",4,7));
console.log(emptyArrayObject.fill("CoreJava",7));

// flat(depth_factor):flattedArray
let nestedArray=[["a","b",["A","B",[1,2,["I","II",["i","ii"]]]]],["c","d",["C","D",[3,4,["III","IV",["iii","iv"]]]]],["e","f",,["E","F",[5,6,["V","VI",["v","vi"]]]]]];
console.log(nestedArray);
console.log(nestedArray.flat(Infinity));

// sort():sortedArray
// sort(callBackFunction):sortedArray
let numbers=[-10,110,45,11,5,-55];
console.log(numbers.sort((firstElement,secondElement)=>{
    return firstElement-secondElement;
}));
let courses=["JavaLibrary","JavaScript","JavaProgramming","Java"];
console.log(courses.sort((firstElement,secondElement)=>{
    firstElement.length-secondElement.length;
}));

// map(callBackFunction):mappedArray
let numericals=[1,3,5,7,9,11];
console.log(numericals.map(number=>{return number*2}));
console.log(numericals.map(number=>{return number**2}));
console.log(numericals.map(number=>{return number**3}));

let radius=[90,5,9,15,20];
console.log(radius.map(radius=>{return 3.142*radius*radius}));
console.log(radius.map(radius=>{return 3.142*radius*2}));

// find(callBackFunction):foundElement
console.log(radius.find(radius=>{
    if(radius<0){
        return radius;
    }
}));

// findIndex(callBackFunction):foundElementIndex
console.log(radius.findIndex(radius=>{
    if(radius<10){
        return radius;
    }
}));

// filter(callBackFunction):filteredArray
let numerics=[1,2,3,4,5,6,7,8,9,10,11,12];
console.log(`Odd numbers : ${numerics.filter(numeric=>{
    return numeric%2==1;
})}`);
console.log(`Even numbers : ${numerics.filter(numeric=>{
    return numeric%2==0;
})}`);

// some():boolean
let students=["Srikanth","Ajay","Pawan","Sai","SaiPawan"];
console.log(students.some(student=>{
    if(student.length<=5){
        return student;
    }
}));

// every():boolean
console.log(students.every(student=>{
    if(student.length<=5){
        return student;
    }
}));

// keys():ArrayIterator
for(let studentKey of students.keys()){
    console.log(studentKey);
}
// values():ArrayIterator
for(let studentValue of students.values()){
    console.log(studentValue);
}
// entries():ArrayIterator
for(let studentEntry of students.entries()){
    console.log(studentEntry);
}


// how many ways a developer can iterate/enumerate on array objects
// for loop
for(let studentIndex=0;studentIndex<=students.length-1;studentIndex++){
    console.log(students[studentIndex]);
}

// for of loop
for(let student of students){
    console.log(student);
}

// for in loop
for(let studentIndex in students){
    console.log(students[studentIndex]);
}

// forEach(callBackFunction):void
students.forEach(student => {
    console.log(student);
});