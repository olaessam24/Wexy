// dark mode
function toggleDarkMode() {
    document.documentElement.classList.toggle("dark");
}

// responsive in mobile
const menuBtn = document.getElementById("menuBtn");
const mobileMenu = document.getElementById("mobileMenu");
const mobileLinks = mobileMenu.querySelectorAll("a");
const closeMenu = document.getElementById("closeMobileMenu");

menuBtn.addEventListener("click", () => {
    mobileMenu.classList.toggle("hidden");
});
closeMenu.addEventListener("click", () => {
  mobileMenu.classList.add("hidden");
});
mobileLinks.forEach(link => {
    link.addEventListener("click", () => {
        mobileMenu.classList.add("hidden");
    });
});

// tetemonial section
const testimonials = document.querySelectorAll(".testimonial");
const nextBtn = document.getElementById("next");
const prevBtn = document.getElementById("prev");

let index = 0;

function showTestimonial(i){

  testimonials.forEach((t)=>{
    t.classList.add("hidden");
  });

  testimonials[i].classList.remove("hidden");
}

nextBtn.addEventListener("click",()=>{

  index++;

  if(index >= testimonials.length){
    index = 0;
  }

  showTestimonial(index);
});

prevBtn.addEventListener("click",()=>{

  index--;

  if(index < 0){
    index = testimonials.length - 1;
  }

  showTestimonial(index);
});

// form validation
let form=document.getElementById("form");
form.addEventListener("submit",function (e){
    e.preventDefault() ;
    var namee=document.getElementById("name").value ;
    var lastname=document.getElementById("lastname").value;
    var email=document.getElementById("email").value;
    var number=document.getElementById("number").value;
    var subject=document.getElementById("subject").value;
    var message=document.getElementById("message").value;

    var nameError = document.getElementById("nameerror");
    var lastnameErorr =document.getElementById("lasterror")
    var emailError = document.getElementById("emailerror");
    var numberError = document.getElementById("numbererror")
    var subjectError = document.getElementById("subjecterror");
    var messageError = document.getElementById("message-erorr");


    nameError.textContent = "";
    lastnameErorr.textContent =""
    emailError.textContent = "";
    numberError.textContent = "";
    subjectError.textContent = "";
    messageError.textContent= "";
   

    var valid = true;

   
    if (namee === "") {
        nameError.textContent = "Please Enter Your Name.";
        valid = false;
    } else if (namee.length < 3 || namee.length > 10) {
        nameError.textContent = "Name Must Be 3:10 Characters.";
        valid = false;
    }
    if (lastname === ""){
        lastnameErorr.textContent="Please Enter Your Last Name. ";
        valid=false ;
    }
    if (email === "") {
        emailError.textContent = "Please Enter Your Email.";
        valid = false;
    }
    if (number === ""){
        numberError.textContent="Please Enter Your Number.";
        valid=false ;
    }else if (number.length<11){
        numberError.textContent = "Please Enter Your Number The Least 11 ." ;
        valid = false ;
    }
    if (subject !== "" && subject.length < 3) {
        subjectError.textContent = "Subject Must Be At Least 3 Characters.";
        valid = false;
    } 
    if (message !== "" && message.length < 5) {
        messageError.textContent="Please Enter Your Massege Least 6 ."
        valid = false;
    }
    if (valid) {
        alert("Form submitted successfully!");
    }
   

});