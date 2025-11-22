// oninput event handler
let errorStatement=document.getElementById("error_statement");

// handler function
function validatePasswordLength(){
    let passwordLength=document.getElementById("password_inputbox").value.length;
    if(passwordLength==0){
        errorStatement.textContent="";
    }
    else if(passwordLength<8){
        errorStatement.textContent="Password is too weak!!";
        errorStatement.style.color="red";
    }
    else if(passwordLength>=8 && passwordLength<=16){
        errorStatement.textContent="Password is strong!!";
        errorStatement.style.color="green";
    }
    else if(passwordLength>16){
        errorStatement.textContent="Password is too strong!!";
        errorStatement.style.color="orange";
    }
}