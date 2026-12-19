
// Récupération du bouton et du body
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

// Détection du clic sur le bouton
bouton.addEventListener("click", changerTheme);
