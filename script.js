const button = document.getElementById("helloButton");
const intro = document.getElementById("introduction");

const saytThanks = function(){
    intro.textContent = "hello! Thanks for visiting my pager!";
}

button.addEventListener("click,sayThanks");