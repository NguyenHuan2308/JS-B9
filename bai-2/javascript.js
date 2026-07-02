let so1 = document.querySelector(".so1");
let so2 = document.querySelector(".so2");
let so3 = document.querySelector(".so3");
let so4 = document.querySelector(".so4");
let so5 = document.querySelector(".so5");
let result = document.querySelector(".result span");

document.querySelector(".btn").addEventListener("click", function () {
    let total = (Number(so1.value) + Number(so2.value) + Number(so3.value) + Number(so4.value) + Number(so5.value)) / 5;
    result.innerHTML = total;
});