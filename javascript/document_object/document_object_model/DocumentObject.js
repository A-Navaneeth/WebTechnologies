// childNodes:NodeList
console.dir(document.childNodes);
console.dir(document.head.childNodes);

// children:HTMLColection
console.dir(document.children);
console.dir(document.head.children);
console.dir(document.body.children);

// childElementCount:number
console.log(document.head.childElementCount);
console.log(document.body.childElementCount);

// selectors
// manipulators
/*
    innerHTML:string
    innerText:string
    textContent:string
    */
let topicHeading=document.getElementById("topic_heading");
console.log(topicHeading.innerText);
console.log(document.getElementById("topic_heading").textContent);
topicHeading.textContent="DocumentObjectModel";