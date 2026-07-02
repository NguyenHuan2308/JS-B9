let num = document.querySelector(".number");
let result = document.querySelector(".result span");

document.querySelector(".btn").addEventListener("click", function () {
    let num1 = Number(num.value);
    let num2 = num1 % 10;
    let num3 = Number.parseInt(num1 / 10);
    result.innerHTML = num2 + num3;
});
