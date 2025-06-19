// console.log("test");

// window.onload = function () {
//   // --- MENU DÉROULANT ---
//   const ressource = document.getElementById('Ressource');
//   const boutonRessource = document.querySelector('#bouton-offrande-long');

//   function toggle(el) {
//     const isHidden = window.getComputedStyle(el).display === 'none';
//     el.style.display = isHidden ? 'block' : 'none';
//   }

//   if (ressource && boutonRessource) {
//     boutonRessource.addEventListener('click', function (event) {
//       event.stopPropagation();
//       toggle(ressource);
//     });

//     window.addEventListener('click', function (event) {
//       if (!ressource.contains(event.target) && !boutonRessource.contains(event.target)) {
//         ressource.style.display = 'none';
//       }
//     });
//   }

//   // --- GESTION DES RESSOURCES ---
//   const Ressources = [];

//   function parseRessource(className, id) {
//     const classEl = document.getElementsByClassName(className);
//     const idEl = document.getElementById(id);

//     if (classEl.length === 0 || !idEl) return;

//     const nom = className;
//     const [total, max] = idEl.textContent.split('/').map(Number);
//     Ressources.push({ nom, total, max });
//   }

//   parseRessource("Boeuf", "boeuf");
//   parseRessource("Poisson", "poisson");
//   parseRessource("Charbon", "charbon");
//   parseRessource("Encre", "encre");
//   parseRessource("Marbre", "marbre");
//   parseRessource("Cereale", "cereale");
//   parseRessource("Olive", "olive");
//   parseRessource("Bouclier", "bouclier");

//   console.log("Ressources initialisées :", Ressources);

//   function chRessources(ressources) {
//     ressources.forEach(r => {
//       const el = document.getElementById(r.nom.toLowerCase());
//       if (el) {
//         el.textContent = `${r.total}/${r.max}`;
//         console.log(`Mis à jour ${r.nom}: ${r.total}/${r.max} dans #${r.nom.toLowerCase()}`);
//       } else {
//         console.warn(`Élément manquant pour ${r.nom}`);
//       }
//     });
//   }

//   function setupButton(id, nom, cout) {
//     const btn = document.getElementById(id);
//     if (!btn) return;

//     btn.addEventListener('click', function () {
//       const ressource = Ressources.find(r => r.nom === nom);
//       if (ressource && ressource.total >= cout) {
//         ressource.total -= cout;
//         chRessources(Ressources);
//       } else {
//         alert(`Pas assez de ${nom}`);
//       }
//     });
//   }

//   setupButton('bouton-boeuf', 'Boeuf', 1);
//   setupButton('bouton-poisson', 'Poisson', 3);
//   setupButton('bouton-charbon', 'Charbon', 3);
//   setupButton('bouton-encre', 'Encre', 1);
//   setupButton('bouton-marbre', 'Marbre', 1);
//   setupButton('bouton-cereale', 'Cereale', 1);
//   setupButton('bouton-olive', 'Olive', 1);
//   setupButton('bouton-bouclier', 'Bouclier', 1);
let reset = document.getElementById('reset')

if (reset){

  reset.addEventListener('click', function(e){
      localStorage.setItem('ressources', JSON.stringify([{
          nom : 'Pièces',
          valeur : 1000
        }, {
          nom : 'Boeuf',
          valeur : 16
        },{
          nom : 'Bois',
          valeur : 100
        }, {
          nom : 'Céréales',
          valeur : 40
        },{
          nom : 'Oeufs',
          valeur : 200
        },{
          nom : 'Raisin',
          valeur : 12
        },{
          nom : 'Olives',
          valeur : 15
        },{
          nom : 'Encre de Sèche',
          valeur : 35
        },{
          nom : 'Algues',
          valeur : 300
        },{
          nom : 'Perle',
          valeur : 4
        },{
          nom : 'Blasons',
          valeur : 0
        },{
          nom : 'Marcassins',
          valeur : 1
        },{
          nom : 'Charbon',
          valeur : 50
        },{
          nom : 'Fer',
          valeur : 46
        },{
          nom : 'Pierres Précieuses',
          valeur : 2
        },{
          nom : 'Marbre',
          valeur : 9
        },{
          nom : 'Vin',
          valeur : 27
        },{
          nom : 'Poissons',
          valeur : 80
        }]))
  })
}

let sante = 1;
let education = 1;
let combativite = 1;
let agriculture = 1;
let productionMiniere = 1;



sante = JSON.parse(localStorage.getItem('sante')) || 1;
// BACCHUS
education = JSON.parse(localStorage.getItem('education')) || 1;
// JUNON
combativite = JSON.parse(localStorage.getItem('combativite')) || 1;
// PLUTON NEPTUNE MARS
agriculture = JSON.parse(localStorage.getItem('agriculture')) || 1;
// CERES 
productionMiniere = JSON.parse(localStorage.getItem('productionMiniere')) || 1;
// PLUTON VULCAIN 



// === INITIALISATION DES RESSOURCES ===
const ressourcesDefault = [
  { nom: 'Pièces', valeur: 1000 },
  { nom: 'Boeuf', valeur: 16 },
  { nom: 'Bois', valeur: 100 },
  { nom: 'Céréales', valeur: 40 },
  { nom: 'Oeufs', valeur: 200 },
  { nom: 'Raisin', valeur: 12 },
  { nom: 'Olives', valeur: 15 },
  { nom: 'Encre de Sèche', valeur: 35 },
  { nom: 'Algues', valeur: 300 },
  { nom: 'Perle', valeur: 4 },
  { nom: 'Blasons', valeur: 0 },
  { nom: 'Marcassins', valeur: 1 },
  { nom: 'Charbon', valeur: 50 },
  { nom: 'Fer', valeur: 46 },
  { nom: 'Pierres Précieuses', valeur: 2 },
  { nom: 'Marbre', valeur: 9 },
  { nom: 'Vin', valeur: 27 },
  { nom: 'Poissons', valeur: 80 }
];

let ressources = JSON.parse(localStorage.getItem('ressources')) || ressourcesDefault;
if (!Array.isArray(ressources) || ressources.length !== ressourcesDefault.length) {
  ressources = ressourcesDefault;
  localStorage.setItem('ressources', JSON.stringify(ressources));
}

// === FONCTIONS UTILITAIRES ===
function updateRessource(index, amount) {
  ressources[index].valeur -= amount;
  localStorage.setItem('ressources', JSON.stringify(ressources));
}

function getRessourceValue(index) {
  return ressources[index]?.valeur ?? 0;
}

function setText(id, index, max) {
  const el = document.getElementById(id);
  if (el) {
    el.textContent = `${getRessourceValue(index)}/${max}`;
  }
}

function initPluton() {
  const data = [
    { id: "boeuf", index: 1, max: 1 },
    { id: "poisson", index: 17, max: 3 },
    { id: "charbon", index: 12, max: 6 }
  ];

  data.forEach(({ id, index, max }) => setText(id, index, max));

  const boutons = [
    { id: "bouton-boeuf", index: 1, cost: 1 },
    { id: "bouton-poisson", index: 17, cost: 3 },
    { id: "bouton-charbon", index: 12, cost: 6 }
  ];

  let boeufsDepenses = 0;

  boutons.forEach(({ id, index, cost }) => {
    const btn = document.getElementById(id);
    if (btn) {
      btn.addEventListener("click", (e) => {
        e.preventDefault();
        if (getRessourceValue(index) >= cost) {
          updateRessource(index, cost);
          setText(data.find(d => d.index === index).id, index, data.find(d => d.index === index).max);

          if (id === "bouton-boeuf") {
            boeufsDepenses++;

            if (boeufsDepenses >= 2) {
              productionMiniere++;
              localStorage.setItem('productionMiniere', JSON.stringify(productionMiniere));
              boeufsDepenses = 0;

              const nivMine = document.getElementById("niv_mines");
              if (nivMine) {
                nivMine.textContent = productionMiniere;
              }
            }
          }
        } else {
          alert(`Erreur: Pas assez de ${ressources[index].nom}`);
        }
      });
    }
  });

  const nivMine = document.getElementById("niv_mines");
  if (nivMine) {
    nivMine.textContent = productionMiniere;
  }
}
// === OFFRANDES - PLUTON ===
// function initPluton() {
//   const data = [
//     { id: "boeuf", index: 1, max: 1 },
//     { id: "poisson", index: 17, max: 3 },
//     { id: "charbon", index: 12, max: 6 }
//   ];

//   data.forEach(({ id, index, max }) => setText(id, index, max));

//   const boutons = [
//     { id: "bouton-boeuf", index: 1, cost: 1 },
//     { id: "bouton-poisson", index: 17, cost: 3 },
//     { id: "bouton-charbon", index: 12, cost: 6 }
//   ];

//   boutons.forEach(({ id, index, cost }) => {
//     const btn = document.getElementById(id);
//     if (btn) {
//       btn.addEventListener("click", (e) => {
//         e.preventDefault();
//         if (getRessourceValue(index) >= cost) {
//           updateRessource(index, cost);
//           setText(data.find(d => d.index === index).id, index, data.find(d => d.index === index).max);
//         } else {
//           alert(`Erreur: Pas assez de ${ressources[index].nom}`);
//         }
//       });
//     }
//   });
//   const nivMine = document.getElementById("niv_mines");
// if (nivMine) {
//   nivMine.textContent = `${productionMiniere}`;
// }

// // Compteur pour compétence
// let boeufsDepenses = 0;
// const boutonBoeuf = document.getElementById('bouton-boeuf');

// if (boutonBoeuf) {
//   boutonBoeuf.addEventListener('click', function () {
//     // const boeuf = 'Boeuf';
//     // if (boeuf && boeuf.total >= 1) {
//       boeufsDepenses += 1;
//       console.log("Bœufs dépensés :", boeufsDepenses);

//       if (boeufsDepenses >= 6) {
//         productionMiniere += 1;
//         localStorage.setItem('productionMiniere', JSON.stringify(productionMiniere));
//         boeufsDepenses = 0;

//         if (nivMine) {
//           nivMine.textContent = `${productionMiniere}`;
//         }
//       }
    
//   });
// }
// }

// === OFFRANDES - BACCHUS ===
function initBacchus() {
  const data = [
    { id: "vin", index: 16, max: 6 },
    { id: "raisin", index: 5, max: 2 },
    { id: "oeuf", index: 4, max: 10 }
  ];

  data.forEach(({ id, index, max }) => setText(id, index, max));

  const boutons = [
    { id: "bouton-vin", index: 16, cost: 6 },
    { id: "bouton-raisin", index: 5, cost: 2 },
    { id: "bouton-oeuf", index: 4, cost: 10 }
  ];

  boutons.forEach(({ id, index, cost }) => {
    const btn = document.getElementById(id);
    if (btn) {
      btn.addEventListener("click", (e) => {
        e.preventDefault();
        if (getRessourceValue(index) >= cost) {
          updateRessource(index, cost);
          setText(data.find(d => d.index === index).id, index, data.find(d => d.index === index).max);
        } else {
          alert(`Erreur: Pas assez de ${ressources[index].nom}`);
        }
      });
    }
  });
}

// === OFFRANDES - Vulcain ===
function initVulcain() {
  const data = [
    { id: "fer", index: 13, max: 3 },
    { id: "marbre", index: 15, max: 2 },
    { id: "pierres", index: 14, max: 2 }
  ];

  data.forEach(({ id, index, max }) => setText(id, index, max));

  const boutons = [
    { id: "bouton-fer", index: 13, cost: 3 },
    { id: "bouton-marbre", index: 15, cost: 2 },
    { id: "bouton-pierres", index: 14, cost: 2 }
  ];

  boutons.forEach(({ id, index, cost }) => {
    const btn = document.getElementById(id);
    if (btn) {
      btn.addEventListener("click", (e) => {
        e.preventDefault();
        if (getRessourceValue(index) >= cost) {
          updateRessource(index, cost);
          setText(data.find(d => d.index === index).id, index, data.find(d => d.index === index).max);
        } else {
          alert(`Erreur: Pas assez de ${ressources[index].nom}`);
        }
      });
    }
  });
}

// === OFFRANDES - Junon ===
function initJunon() {
  const data = [
    { id: "encre", index: 7, max: 3 },
    { id: "marbre", index: 15, max: 2 },
    { id: "boeufs", index: 1, max: 2 }
  ];

  data.forEach(({ id, index, max }) => setText(id, index, max));

  const boutons = [
    { id: "bouton-encre", index: 7, cost: 3 },
    { id: "bouton-marbre", index: 15, cost: 2 },
    { id: "bouton-boeufs", index: 1, cost: 2 }
  ];

  boutons.forEach(({ id, index, cost }) => {
    const btn = document.getElementById(id);
    if (btn) {
      btn.addEventListener("click", (e) => {
        e.preventDefault();
        if (getRessourceValue(index) >= cost) {
          updateRessource(index, cost);
          setText(data.find(d => d.index === index).id, index, data.find(d => d.index === index).max);
        } else {
          alert(`Erreur: Pas assez de ${ressources[index].nom}`);
        }
      });
    }
  });
}

// === OFFRANDES - Cérès ===
function initCeres() {
  const data = [
    { id: "cereales", index: 3, max: 7 },
    { id: "olives", index: 6, max: 3 },
    { id: "bois", index: 2, max: 9 }
  ];

  data.forEach(({ id, index, max }) => setText(id, index, max));

  const boutons = [
    { id: "bouton-cereales", index: 3, cost: 7 },
    { id: "bouton-olive", index: 6, cost: 3 },
    { id: "bouton-bois", index: 2, cost: 9 }
  ];

  boutons.forEach(({ id, index, cost }) => {
    const btn = document.getElementById(id);
    if (btn) {
      btn.addEventListener("click", (e) => {
        e.preventDefault();
        if (getRessourceValue(index) >= cost) {
          updateRessource(index, cost);
          setText(data.find(d => d.index === index).id, index, data.find(d => d.index === index).max);
        } else {
          alert(`Erreur: Pas assez de ${ressources[index].nom}`);
        }
      });
    }
  });
}

// === OFFRANDES - Mars ===
function initMars() {
  const data = [
    { id: "bouclier", index: 10, max: 1 },
    { id: "boeufs", index: 1, max: 3 },
    { id: "perle", index: 9, max: 1 }
  ];

  data.forEach(({ id, index, max }) => setText(id, index, max));

  const boutons = [
    { id: "bouton-bouclier", index: 10, cost: 1 },
    { id: "bouton-boeufs", index: 1, cost: 3 },
    { id: "bouton-perle", index: 9, cost: 1 }
  ];

  boutons.forEach(({ id, index, cost }) => {
    const btn = document.getElementById(id);
    if (btn) {
      btn.addEventListener("click", (e) => {
        e.preventDefault();
        if (getRessourceValue(index) >= cost) {
          updateRessource(index, cost);
          setText(data.find(d => d.index === index).id, index, data.find(d => d.index === index).max);
        } else {
          alert(`Erreur: Pas assez de ${ressources[index].nom}`);
        }
      });
    }
  });
}

// === OFFRANDES - Neptune ===
function initNeptune() {
  const data = [
    { id: "poisson", index: 17, max: 5 },
    { id: "algue", index: 8, max: 12 },
    { id: "perle", index: 9, max: 1 }
  ];

  data.forEach(({ id, index, max }) => setText(id, index, max));

  const boutons = [
    { id: "bouton-poisson", index: 17, cost: 5 },
    { id: "bouton-algue", index: 8, cost: 12 },
    { id: "bouton-perle", index: 9, cost: 1 }
  ];

  boutons.forEach(({ id, index, cost }) => {
    const btn = document.getElementById(id);
    if (btn) {
      btn.addEventListener("click", (e) => {
        e.preventDefault();
        if (getRessourceValue(index) >= cost) {
          updateRessource(index, cost);
          setText(data.find(d => d.index === index).id, index, data.find(d => d.index === index).max);
        } else {
          alert(`Erreur: Pas assez de ${ressources[index].nom}`);
        }
      });
    }
  });
}

// === MENU DEROULANT COMMUN ===
function initMenu() {
  const menu = document.getElementById('menu');
  const ressource = document.getElementById('Ressource');
  const bouton = document.querySelector('.bouton');
  const boutonPluton = document.getElementById('bouton-offrande-long');
  const boutonBacchus = document.getElementById('bouton-offrande-long');
  const boutonVulcain = document.getElementById('bouton-offrande-long');
  const boutonJunon = document.getElementById('bouton-offrande-long');
  const boutonCeres = document.getElementById('bouton-offrande-long');
  const boutonMars = document.getElementById('bouton-offrande-long');
  const boutonNeptune = document.getElementById('bouton-offrande-long');
  

  function toggle(el) {
    if (el) el.style.display = (el.style.display === 'block') ? 'none' : 'block';
  }

  if (bouton) {
    bouton.addEventListener('click', (e) => {
      e.stopPropagation();
      toggle(menu);
      if (ressource) ressource.style.display = 'none';
    });
  }

  if (boutonPluton) {
    boutonPluton.addEventListener('click', (e) => {
      e.stopPropagation();
      toggle(ressource);
      if (menu) menu.style.display = 'none';
    });
  }

  if (boutonBacchus) {
    boutonBacchus.addEventListener('click', (e) => {
      e.stopPropagation();
      toggle(ressource);
      if (menu) menu.style.display = 'none';
    });
  }

   if (boutonVulcain) {
    boutonVulcain.addEventListener('click', (e) => {
      e.stopPropagation();
      toggle(ressource);
      if (menu) menu.style.display = 'none';
    });
  }

   if (boutonJunon) {
    boutonJunon.addEventListener('click', (e) => {
      e.stopPropagation();
      toggle(ressource);
      if (menu) menu.style.display = 'none';
    });
  }

  if (boutonCeres) {
    boutonCeres.addEventListener('click', (e) => {
      e.stopPropagation();
      toggle(ressource);
      if (menu) menu.style.display = 'none';
    });
  }

  if (boutonMars) {
    boutonMars.addEventListener('click', (e) => {
      e.stopPropagation();
      toggle(ressource);
      if (menu) menu.style.display = 'none';
    });
  }

  if (boutonNeptune) {
    boutonNeptune.addEventListener('click', (e) => {
      e.stopPropagation();
      toggle(ressource);
      if (menu) menu.style.display = 'none';
    });
  }

  window.addEventListener('click', (e) => {
    if (menu && !menu.contains(e.target) && bouton && !bouton.contains(e.target)) {
      menu.style.display = 'none';
    }
    if (ressource && !ressource.contains(e.target) &&
        !boutonPluton?.contains(e.target) && !boutonBacchus?.contains(e.target)) {
      ressource.style.display = 'none';
    }
  });
}

// === INITIALISATION GLOBALE ===
window.onload = function () {
  initMenu();
  initPluton();
  initBacchus();
  initVulcain();
  initJunon();
  initCeres();
  initMars();
  initNeptune();
};

// let productionMiniere = JSON.parse(localStorage.getItem('productionMiniere')) || 1;
// const nivMine = document.getElementById("niv_mines");
// if (nivMine) {
//   nivMine.textContent = `${productionMiniere}`;
// }

// // Compteur pour compétence
// let boeufsDepenses = 0;
// const boutonBoeuf = document.getElementById('bouton-boeuf');

// if (boutonBoeuf) {
//   boutonBoeuf.addEventListener('click', function () {
//     const boeuf = 'Boeuf';
//     if (boeuf && boeuf.total >= 1) {
//       boeufsDepenses += 1;
//       console.log("Bœufs dépensés :", boeufsDepenses);

//       if (boeufsDepenses >= 6) {
//         productionMiniere += 1;
//         localStorage.setItem('productionMiniere', JSON.stringify(productionMiniere));
//         boeufsDepenses = 0;

//         if (nivMine) {
//           nivMine.textContent = `${productionMiniere}`;
//         }
//       }
//     }
//   });
// }

  // chRessources(Ressources);
