// Bouton "+ Ajouter une tâche" : au clic, aller sur la page Tâches au niveau du titre
const button1 = document.querySelector(".btn-ajouter1")
button1?.addEventListener("click", ()=> {
    window.location.href = "taches.html#title"
})

// Bouton "+ Ajouter un cours" : au clic, aller sur la page Cours
const button2 = document.querySelector(".btn-ajouter2")
button2?.addEventListener("click", ()=> {
    window.location.href = "cours.html?ajout=1#nom"
})

// Fenêtre d'ajout : s'affiche si l'adresse contient ?ajout=1
const overlay = document.querySelector("#overlay")
const params = new URLSearchParams(window.location.search)
const ajout = params.get("ajout")

// Bouton "Fermer" : cache la fenêtre quand on clique sur le bouton fermer
const fermer = document.querySelector("#fermer-modal")
fermer?.addEventListener("click", () =>{
    overlay?.classList.remove("active")
    fermer?.classList.remove("active")
})

// Affiche la fenêtre si ajout vaut "1"
if(ajout === "1" ){
    overlay?.classList.add("active")
    fermer?.classList.add("active")
}