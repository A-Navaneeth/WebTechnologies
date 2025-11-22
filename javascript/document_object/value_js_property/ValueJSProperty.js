// Value JS Property

function toTakeUserCredentials(){
    let userCredentials=document.body.querySelectorAll(".input_boxes");
    let username=userCredentials[0].value;
    let password=userCredentials[1].value;
    console.log(`Username: ${username} | Password: ${password}`);
    let messageElement=document.getElementById("message_container");
    if(username=="" || password==""){
        messageElement.textContent="Please enter valid credentials!!";
        messageElement.style.color="red";
    }
    else{
        messageElement.textContent=`Username: ${username} | Password: ${password}`;
        messageElement.style.color="darkblue";
        userCredentials[0].value="";
        userCredentials[1].value="";
    }
}