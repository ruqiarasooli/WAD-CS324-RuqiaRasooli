document.addEventListener("DOMContentLoaded", function()
{


const form= document.querySelector(".reg-form");
const fullname=document.querySelector("#fullname");
const email=document.querySelector("#emailaddress");
const age=document.querySelector("#age");
const phone=document.querySelector("#phoneno");
const topics=document.querySelector("#topics");
const workshop=document.querySelector("#workshopdate")
const nameError = document.querySelector("#nameError");
const emailError = document.querySelector("#emailError");
const ageError = document.querySelector("#ageError");
const phoneError = document.querySelector("#phoneError");
const topicError = document.querySelector("#topicError");
const online = document.querySelector("#online");
const campus = document.querySelector("#campus");
const attendanceError = document.querySelector("#attendanceError");
const dateError = document.querySelector("#dateError");






fullname.addEventListener("focus", function() {
    fullname.style.backgroundColor = "#EEF2FF";
});

fullname.addEventListener("blur", function() {
    fullname.style.backgroundColor = "white";
});

topics.addEventListener("change", function() {
    topicError.textContent = "";
});

online.addEventListener("change", function() {
    attendanceError.textContent = "";
});

campus.addEventListener("change", function() {
    attendanceError.textContent = "";
});











form.addEventListener("submit", function(event)
{
    event.preventDefault();
    let isValid=true;












    const namePattern=/^[A-Za-z ]+$/;
    if(fullname.value.trim()==="")
    {
        nameError.textContent="Full Name is Required!";
         isValid=false;
        
    }
    else if(namePattern.test(fullname.value.trim())===false)
    {
        nameError.textContent="please enter letters only.";
        isValid=false;

    }
    else{
        nameError.textContent="";
    }




    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if(email.value.trim()==="")
    {
        emailError.textContent="Email Address is required!";
         isValid=false;

    }
    else if(emailPattern.test(email.value.trim())===false)
    {
        emailError.textContent="please follow this pattern -   ( username@gmail.com )";
     isValid=false;
    }

    else{
        emailError.textContent="";
    }








    if(age.value.trim()==="")
    {
        ageError.textContent="Age is Required!";
         isValid=false;

    }

    else if(Number(age.value)<16)
    {
        ageError.textContent="You age must be at least 16 years old.";
 isValid=false;
    }
    else{
        ageError.textContent="";
    }






    const phonePattern = /^(03\d{9}|\+923\d{9})$/;

    if(phone.value.trim()==="")
    {
        phoneError.textContent="Phone number is Required!";
         isValid=false;
    }

    else if(phonePattern.test(phone.value.trim())===false)
    {
        phoneError.textContent="Please Enter a valid Pakistani Phone number!";
 isValid=false;
    }
    else{
        phoneError.textContent="";
    }




if(topics.value.trim()==="")
{
    topicError.textContent="Please select a workshop topic!";
     isValid=false;

}
else
{
    topicError.textContent="";
}







if(online.checked=== false  && campus.checked===false)
{
    attendanceError.textContent= "Please select an attendance mode!";
 isValid=false;
}

else
{
    attendanceError.textContent="";
}


const today = new Date().toISOString().split("T")[0];

if(workshop.value.trim()==="")
{
    dateError.textContent="Please select a workshop date";
     isValid=false;
}

else if(workshop.value < today)
{
    dateError.textContent="Workshop date cannot be in the past!";
     isValid=false;
}
else{
    dateError.textContent="";
}







if (isValid === true) {
    alert("Registration successful!");
}




  //  console.log(fullname.value);
//console.log(age.value);
   // alert("Form submitted!");
});





});