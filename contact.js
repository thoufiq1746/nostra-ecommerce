var sidenav = document.querySelector(".side-navbar")


function showNavbar()
{
    sidenav.style.left="0"

}


function closeNavbar()
{
        sidenav.style.left="-70%"



}


var form = document.getElementById("contactform");

form.addEventListener("submit", function(event) {

    event.preventDefault();

    var name = document.getElementById("name").value;
    var phone = document.getElementById("phone").value;
    var email = document.getElementById("email").value;
    var message = document.getElementById("message").value;

    if (name == "" || phone == "" || email == "" || message == "") {
        alert("Please fill all the fields");
    }
    else if(phone .length !=10)
        {
            alert("Phone no must contain 10 digits");


    }
    else if(!email.includes("@")|| !email.includes(".")){
        alert("Please enter valid email");

    }
    else if(!email.endsWith("gmail.com")){
        alert("Please enter valid email");

    }
    else {
        alert("Your message submitted successfully!");
    }
    form.reset();

});