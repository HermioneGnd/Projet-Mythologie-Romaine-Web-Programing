console.log("test");
// === Variables globales ===
let tempsEcoule = 0;
let intervalId = null;

const ressources = {

        boeufs :16,
        pieces :1000,
        bois :100,cereales :40,
        fer :46,
        charbon :50 ,
        poissons:80,
        perles :4,
        gemmes :2,
        vin:27,
        marbre :9,
        marcassin :1,
        oeufs : 200,
        raisins : 15,
        olives :12,
        encre :10,
        algues :2,
        blason:0
};










function chRessources() {
    for (const nom in ressources) {
        const elem = document.getElementById(nom);
        if (elem) {
            elem.innerHTML = ressources[nom];
        }
    }
}


    

// === Ajoute des ressources toutes les 3 minutes ===
function ajouterRessources3() {
    ressources.boeufs += 1;
    ressources.bois +=10;
    ressources.poissons += 5;
    ressources.oeufs +=20;
     // ici on ajoute 10 boeufs 
    if (typeof chRessources === "function") {
        chRessources(ressources);
    }
    
}

function ajouterRessources5() {

    ressources.perles +=1;
    ressources.pieces +=50;
    ressources.marbre +=2;
    ressources.vin += 2;
    ressources.fer+= 6;



     // ici on ajoute 10 boeufs 
    if (typeof chRessources === "function") {
        chRessources(ressources);
    }
    
}


// === Timer principal ===
function demarrerTimerRessources() {
    intervalId = setInterval(() => {
        tempsEcoule++;

        if (tempsEcoule % 10 === 0) {
            ajouterRessources3();
            // document.getElementById('annee').innerHTML += 1  ;
        }
        if (tempsEcoule % 300 == 0){
            ajouterRessources5();
        }
    }, 1000);
}

// === Arrêt du timer à la fermeture de la page ===
window.addEventListener("beforeunload", () => {
    clearInterval(intervalId);
});

// === Lancement à l'ouverture de la page ===
window.addEventListener("load", () => {
    demarrerTimerRessources();         // on démarre le timer
});


console.log("test");

window.onload = function () {
  const ressource = document.getElementById('Ressource');
  const bouton = document.querySelector('.inventory-button');
  const boutonRessource = document.querySelector('.inventory-button');

  function toggle(el) {
    el.style.display = (el.style.display === 'block') ? 'none' : 'block';
  }


   boutonRessource.addEventListener('click', function(event) {
    console.log("boutoncliqué !")
    event.stopPropagation();
    toggle(ressource);
    
  });


};


