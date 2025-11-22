// Direct Selectors(document object properties)

// title:string
document.title="DirectSelectors";

// body:HTMLBodyElement
let bodyElement=document.body;
Object.assign(bodyElement.style,{
    width:"100vw",
    height:"100vh",
    backgroundImage:"radial-gradient(circle at top,gray,black)"
});

// images:HTMLcollection<HTMLImageElement>
let images=document.images;
for (let image of images) {
    Object.assign(image.style,{
        width:"10vw",
        height:"10vw",
        border:"10px solid white",
        borderRadius:"20px",
        padding:"0.5vw"
    });
}

// forms:HTMLCollection<HTMLFormElement>
let forms=document.forms;
for(let form of forms){
    form.style.paddingLeft="10px";
    if(form.id=="login_form"){
        Object.assign(form.style,{
            color:"white",
            border:"5px solid orange",
            marginBottom:"10px"
        });
    }
    else if(form.id=="signup_form"){
        Object.assign(form.style,{
            color:"orange",
            border:"5px solid white",
        });
    }
}

// anchors:HTMLCollection<HTMLAnchorElement>
let anchors=document.anchors;
for(let anchor of anchors){
    Object.assign(anchor.style,{
        color:"white",
        fontSize:"2vw",
        fontWeight:"bold",
        marginRight:"10px"
    });
}