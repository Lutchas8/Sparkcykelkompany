const params = new URLSearchParams(window.location.search);
const namn = params.get("namn");
const text = document.getElementById("välkommen");
text.textContent = "Välkommen " + namn + "! ";

let perClick = 1;
let timmar = 0;
let pris = 0;
let timmar2 = 0;
let pris2 = 0;
let timmar3 = 0;
let pris3 = 0;
document.getElementById("timer").textContent = "Tid: " + timmar + " timmar";
document.getElementById("pris").textContent = "Pris: " + pris + " kr";
document.getElementById("hyra").addEventListener("click", function () {
    timmar += perClick;
    pris = timmar * 50;
    document.getElementById("timer").textContent = "Tid: " + timmar + " timmar";
    document.getElementById("pris").textContent = "Pris: " + pris + " kr";
});
document.getElementById("timer").textContent = "Tid: " + timmar + " timmar";
document.getElementById("pris").textContent = "Pris: " + pris + " kr";
document.getElementById("hyra2").addEventListener("click", function () {
    timmar2 += perClick;
    pris2 = timmar2 * 75;
    document.getElementById("timer2").textContent = "Tid: " + timmar2 + " timmar";
    document.getElementById("pris2").textContent = "Pris: " + pris2 + " kr";
});
document.getElementById("hyra3").addEventListener("click", function () {
    timmar3 += perClick;
    pris3 = timmar3 * 30;
    document.getElementById("timer3").textContent = "Tid: " + timmar3 + " timmar";
    document.getElementById("pris3").textContent = "Pris: " + pris3 + " kr";
});




