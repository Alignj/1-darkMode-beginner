let switchBtn = document.getElementById("switchBtn");
let body = document.querySelector("body");
//
switchBtn.addEventListener("click", () => {
  body.classList.toggle("dark");
});
