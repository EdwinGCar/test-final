const background = document.querySelector(".background");
const arrows = document.querySelectorAll(".arrow");

arrows.forEach(function (arrow) {

  arrow.addEventListener("click", function (event) {
    event.preventDefault();               
    background.classList.add("closing");      
    setTimeout(function () {
      window.location.href = arrow.href;  
    }, 600);
  });
});
