let length = document.querySelector(".length");
let width = document.querySelector(".width");
let result = document.querySelector(".result span");

document.querySelector(".btn").addEventListener("click", function () {
    let dai = Number(length.value);
    let rong = Number(width.value);

    let area = dai * rong;
    let perimeter = (dai + rong) * 2;
    result.innerHTML = `Diện tích: ${area}; Chu vi: ${perimeter}`;
});
