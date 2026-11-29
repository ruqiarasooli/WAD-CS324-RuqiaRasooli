document.addEventListener("DOMContentLoaded", function() {

  const form=document.getElementById("form031");
  const role=document.getElementById("role");
  const email=document.getElementById("email");
  const username=document.getElementById("username");
  const rating=document.getElementById("rating");
  const comment=document.getElementById("comment");
  const radio=document.querySelectorAll('input[name="usability"]');
  const boxes=document.querySelectorAll(".error-msg");



  function validateComment() {
    const commenterror=document.getElementById("comment-error");
    const text=comment.value;
    if(text.length<15)
    {
        comment.classList.add("error");
        comment.classList.remove("valid");
        commenterror.textContent="too short, write atleast 15 characters.";
        return false;
    }
    else{
        comment.classList.remove("error");
        comment.classList.add("valid");
        commenterror.textContent="";
        return true;
    }
  }
  
  function validateRating() {
    const ratingerror=document.getElementById("rating-error");
    const text=rating.value;
    if (text==="")
    {
      rating.classList.add("error");
      rating.classList.remove("valid");
      ratingerror.textContent="Rating is required.";
      return false;
    }
    const number=Number(text);//CHECK THIS
    if(isNaN(number)) {
      rating.classList.add("error");
      rating.classList.remove("valid");
      ratingerror.textContent="Rating must be a number.";
      return false;
    }

    if(number<1||number>5) {
      rating.classList.add("error");
      rating.classList.remove("valid");
      ratingerror.textContent="Rating must be a number between 1 and 5.";
      return false;
    }
      rating.classList.remove("error");
      rating.classList.add("valid");
      ratingerror.textContent="";
      return true;
  }

  function validateName(){
    const nameerror=document.getElementById("username-error");
    const text=username.value;
    const pattern=/^[A-Za-z ]{3,}$/;

    if(text===""){
        username.classList.add("error");
        username.classList.remove("valid");
        nameerror.textContent="Name is required.";
        return false;
    }

    if (!pattern.test(text)) {
        username.classList.add("error");
        username.classList.remove("valid");
        nameerror.textContent="Name must be at least 3 letters.";
        return false;
    }

        username.classList.remove("error");
        username.classList.add("valid");
        nameerror.textContent="";
        return true;
  }

  function validateEmail() {
    const emailerror=document.getElementById("email-error");
    const text=email.value;
    const pattern =/^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if(text===""){
        email.classList.add("error");
        email.classList.remove("valid");
        emailerror.textContent="Email is required.";
        return false;
    }

    if(!pattern.test(text)){
        email.classList.add("error");
        email.classList.remove("valid");
        emailerror.textContent="Enter valid email.";
        return false;
    }

    email.classList.remove("error");
        email.classList.add("valid");
        emailerror.textContent="";
        return true;
  }

  function validateRole(){
    const roleerror=document.getElementById("role-error");

    if(role.value==="") {
        role.classList.add("error");
        role.classList.remove("valid");
        roleerror.textContent="Choose an option.";
        return false;
    }
        role.classList.remove("error");
        role.classList.add("valid");
        roleerror.textContent="";
        return true;

  }

  function validateUsability(){
    const usabilityerror= document.getElementById("usability-error");
    let picked= false;
    
    for(let item of radio) {
         if (item.checked){
            picked=true;
         }
    }

    if(picked===false){
        usabilityerror.textContent="Choose Yes or No.";
        return false;
    }

    usabilityerror.textContent="";
    return true;
  }
  form.addEventListener("submit", function(e) {
    e.preventDefault();

    const nameOK=validateName();
    const emailOK=validateEmail();
    const ratingOK=validateRating();
    const commentOK=validateComment();
    const roleOK=validateRole();
    const usabilityOK=validateUsability();

    if(nameOK&&emailOK&&ratingOK&&commentOK&&roleOK&&usabilityOK) {
        alert("Thank you for Feedback.");
    }
    else {
        alert("Please fix the errors.");
    }
   
  });

  const textFields =[username, email,rating,comment];

  for(let f of textFields) {
    f.addEventListener("focus", function() {
        f.classList.remove("error");
        document.getElementById(f.id + "-error").textContent ="";
    });
  }
   username.addEventListener("blur", validateName);
   email.addEventListener("blur", validateEmail);
   rating.addEventListener("blur", validateRating);
   comment.addEventListener("blur", validateComment);

   role.addEventListener("change",validateRole);

  for(let item of radio) {
    item.addEventListener("change",validateUsability);  
  }

});