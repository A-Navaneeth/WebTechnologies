// indirect selectors

// getElementsByTagName("tagname"):HTMLCollection
let courseHeadings=document.getElementsByTagName("h1");
let javaHeading=courseHeadings[0];
let pyhtonHeading=courseHeadings[1];
let webHeading=courseHeadings[2];
let sqlHeading=courseHeadings[3];
javaHeading.textContent="CoreJava";
pyhtonHeading.textContent="CorePyhton";
webHeading.textContent="webDevelopment";
sqlHeading.textContent="StructuredQueryLanguage";

// getElementById("id_value"):HTMLElement
let genderHeading=document.getElementById("gender_heading");
genderHeading.textContent="Gender";

// getElementsByClassName("class_value"):HTMLCollection
let buttons=document.getElementsByClassName("buttons");
let subscribeButton=buttons[0];
let followButton=buttons[1];
subscribeButton.textContent="Subscribed";
followButton.textContent="Following";

// getElementsByName("name_value"):NodeList
let genderRadioButtons=document.getElementsByName("Gender");
console.dir(genderRadioButtons);

// querySelector("tagname" | "#id_value" | ".class_value"):FirstElement
let toolButtons=document.querySelector(".buttons");
console.dir(toolButtons);

// querySelectorAll("tagname" | "id_value" | "class_value"):NodeList
let subjectHeadings=document.querySelectorAll(".headings");
console.dir(subjectHeadings);