
// Récupération des éléments HTML
const bouton = document.querySelector("#mode-sombre");
const body = document.querySelector("body");

// Fonction pour changer le thème
function changerTheme() {

    body.classList.toggle("sombre");

    if (body.classList.contains("sombre") === true) {
        bouton.textContent = "Mode clair";
    } else {
        bouton.textContent = "Mode sombre";
    }

}

// Détection du clic
bouton.addEventListener("click", changerTheme);
