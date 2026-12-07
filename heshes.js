const form=document.getElementById("form");

form.addEventListener("submit", function(event) {

    const username=document.getElementById("username").value;
const password=document.getElementById("password").value;
    if (username == "test"&& password =="hej123"){
        window.location.href="inloggad.html";
    }
    else{
            alert("Fel användarnamn eller lösenord. försök igen.");
        }
    })

    