let soat = document.querySelector(".hours")
let min = document.querySelector(".minutes")
let sek = document.querySelector(".seconds")


setInterval(() => {
    let vaqt = new Date()
    soat.innerHTML = vaqt.getHours();
    min.innerHTML = vaqt.getMinutes();
    sek.innerHTML = vaqt.getSeconds();
}, 1000);