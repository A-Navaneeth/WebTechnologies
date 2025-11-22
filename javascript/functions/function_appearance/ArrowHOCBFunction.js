// arrow higher order function
// arrow call back function
let arrowHigherOrderFunction=(anotherFunction)=>{
    anotherFunction();
}
arrowHigherOrderFunction(()=>{
    console.log("ArrowHigherOrderFunction.")
});