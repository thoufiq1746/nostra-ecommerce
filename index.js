var sidenav = document.querySelector(".side-navbar")


function showNavbar()
{
    sidenav.style.left="0"

}


function closeNavbar()
{
        sidenav.style.left="-70%"



}
 

var g = document.getElementById("gmail");
var sub = document.getElementById("sub");

sub.addEventListener("click", function(event){

    var gmail=g.value .trim();

    if(gmail ==""){
        alert("Enter valid email")
    }
    else if(!gmail.endsWith("@gmail.com")){
        alert("Enter valid email")
    }
    else{
        alert("sucessufully ")
        g.value="";
    }

});