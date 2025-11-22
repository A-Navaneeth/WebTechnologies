// Element Creation

let webHeading=document.body.appendChild(document.createElement("h1"));
webHeading.textContent="WebDevelopment";
Object.assign(webHeading.style,{
    fontSize:"5vw",
    fontFamily:"ProductSans",
    color:"greenyellow",
    backgroundColor:"gray",
    textAlign:"center",
    borderRadius:"10px"
});

let parentdivision=document.body.appendChild(document.createElement("div"));
Object.assign(parentdivision.style,{
    width:"15vw",
    height:"15vw",
    backgroundColor:"purple",
    position:"relative",
    top:"10px",
    left:"42.5vw",
    borderRadius:"50px"
});

let childDivision=parentdivision.appendChild(document.createElement("div"));
childDivision.textContent="Web.";
Object.assign(childDivision.style,{
    fontSize:"3vw",
    fontFamily:"ProductSans",
    fontWeight:"bold",
    width:"50%",
    height:"50%",
    backgroundColor:"white",
    borderRadius:"25px",
    position:"absolute",
    top:"25%",
    left:"25%",
    display:"flex",
    justifyContent:"center",
    alignItems:"center"
});

parentdivision.removeChild(childDivision);
