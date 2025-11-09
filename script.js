document.querySelector(".btn").addEventListener("click", function() {
    let name = document.querySelector(".form-control").value.trim();
    if(name !== "") {
        localStorage.setItem("username", name); // save name
        window.location.href = "homepage.html";      // go to homepage
    } else {
        alert("Please enter your name");
    }
});

window.onload = function() {
    let name = localStorage.getItem("username"); 
    if(name) {
        document.querySelector(".name-user").textContent = name;
    }
};
