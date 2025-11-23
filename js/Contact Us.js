let input1 = document.querySelector("#input-1");
let input2 = document.querySelector("input2");
let input3 = document.querySelector("input3");
let input4 = document.querySelector("input4");
let input5 = document.querySelector("input5");
let input6 = document.querySelector("input6");
let submit = document.querySelector("submit");

function validate(ele) {
  regax = {
    input1: /^[a-zA-Z ]{3,}$/,
    input2: /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/,
    input3: /^01[0125][0-9]{8}$/,
    input4: /^[1-9][0-9]?$|^100$/,
    input5: /^(?=.[A-Za-z])(?=.\d)[A-Za-z\d]{8,}$/,
  };
  if (regax[ele.id].test(ele.value)) {
    console.log("match");
    input1.classList.remove("is-invalid");
    ele.classList.add("is-valid");
  } else {
    console.log("no match");
    ele.classList.remove("is-valid");
    ele.classList.add("is-invalid");
  }
}

side.addEventListener("click", function () {
  side.classList.toggle("fa-bars");
  side.classList.add("fa-x");
  nav.classList.toggle("left");
});
