let salary = document.querySelector(".salary");
let workDays = document.querySelector(".workDays");
let result = document.querySelector(".result span");


document.querySelector(".btn").addEventListener("click", function () {
    let total = salary.value * workDays.value;
    result.innerHTML = total;
});
