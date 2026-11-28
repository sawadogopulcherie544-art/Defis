"use strict";
const button1 = document.querySelector(".btn-ajouter1");
button1?.addEventListener("click", () => {
    window.location.href = "taches.html#title";
});
const button2 = document.querySelector(".btn-ajouter2");
button2?.addEventListener("click", () => {
    window.location.href = "cours.html?ajout=1#nom";
});
const overlay = document.querySelector("#overlay");
const params = new URLSearchParams(window.location.search);
const ajout = params.get("ajout");
const fermer = document.querySelector("#fermer-modal");
fermer?.addEventListener("click", () => {
    overlay?.classList.remove("active");
    fermer?.classList.remove("active");
});
if (ajout === "1") {
    overlay?.classList.add("active");
    fermer?.classList.add("active");
}
