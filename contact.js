// js of contact


/*
    Note in css:
        js_success --> is dor input
        js_error --> is for input
        of error --> is for text to be displayed
*/


//Name
const input = document.getElementById("name");
const output = document.getElementById("name_output");
function Name_Validation(){
    const Name = document.getElementById("name").value;
    if(Name === ""){
        showError("Please enter your name");
        return false ;
    }else
    {
        if(Name.length<=2){
            showError("Your name must be more than 2 characters");
            return false ;
        }else
        {
            showSucc();
            return true ;
        }
    }
}
const showError = message =>{
    input.className = "js_error";
    output.textContent = message;
    output.className = "error";
    Shake(input);
}
function showSucc(){
    output.textContent="";
    input.classList.remove("js_error");
}


//Email
const input1 = document.getElementById("email");
const output1 = document.getElementById("email_output");
function Email_Validation(){
    const email = document.getElementById("email").value;
        const regx = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if( !regx.test(email) ){
            cout("It must be : Example@gmail.com");
            return false ;
        }else
        {
            succ();
            return true ;
        }
}
function cout(message){
    output1.textContent = message;
    output1.className ="error";
    input1.className="js_error";
    shake(input1);
    }
function succ(){
    output1.textContent = "";
    input1.classList.remove("js_error");
    }



//subject
const subject_input = document.getElementById("subject");
const subject_output = document.getElementById("subject_output");
function subject_Validation(){
    const subject = document.getElementById("subject").value;
    if(subject === ""){
        Error("Please enter a subject");
        return false ;
    }else
    {
        if(subject.length <= 5 ){
            Error("Enter more than 5 characters");
            return false ;
        }else
        {
            Succ();
            return true ;
        }
    }
}
const Error = message =>{
    subject_input.className = "js_error";
    subject_output.textContent = message;
    subject_output.className = "error";
    Shake(subject_input);
}
function Succ(){
    subject_output.textContent="";
    subject_input.classList.remove("js_error");
}


//Textarea
const Text_input = document.getElementById("message");
const Text_output = document.getElementById("message_output");
function Text_Validation(){
    const Text = document.getElementById("message").value;
    if(Text === ""){
        TextError("Please enter a Text");
        return false ;
    }else
    {
        if(Text.length <= 20 ){
            TextError("Enter more than 20 characters");
            return false ;
        }else
        {
            TextSucc();
            return true ;
        }
    }
}
const TextError = message =>{
    Text_input.className = "js_error";
    Text_output.textContent = message;
    Text_output.className = "error";
    Shake(Text_input);
}
function TextSucc(){
    Text_output.textContent="";
    Text_input.classList.remove("js_error");
}

const submit= document.getElementById("send");
submit.onclick = function(e){
    const succ_out = document.getElementById("succ_output");
    e.preventDefault();
    succ_out.textContent = "";
    const inputtag = document.getElementsByTagName("input");
    const Name = Name_Validation();
    const Email = Email_Validation();
    const Subject = subject_Validation();
    const Text = Text_Validation();
    if( Name && Email && Subject && Text){
        succ_out.textContent = "Successful";
        succ_out.style.color = "rgb(0, 255, 60)"; 
        succ_out.style.marginTop = "20px";
        succ_out.style.marginBottom = "50px";
        succ_out.style.fontSize = "27px";
        succ_out.style.display = "flex";
        succ_out.style.justifyContent = "center";
        inputtag.className = "js_success";
        for (let i = 0; i < inputtag.length; i++) {
            inputtag[i].className = "js_success";
        }
        Text_input.style.border = "2px solid greenyellow";
    }
};