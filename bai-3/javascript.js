let money = document.querySelector(".money");
let result = document.querySelector(".result span");

document.querySelector(".btn").addEventListener("click", function () {
    let total = Number(money.value) * 23500;
    let vnd = new Intl.NumberFormat("vn-VN").format(total);
    result.innerHTML = vnd;
});