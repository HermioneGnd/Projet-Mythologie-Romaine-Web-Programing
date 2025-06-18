console.log("test");

window.onload = function () {
  const menu = document.getElementById('menu');
  const ressource = document.getElementById('Ressource');
  const bouton = document.querySelector('.bouton');
  const boutonRessource = document.querySelector('#bouton-offrande-long');

  function toggle(el) {
    el.style.display = (el.style.display === 'block') ? 'none' : 'block';
  }

  bouton.addEventListener('click', function(event) {
    event.stopPropagation();
    toggle(menu);
    ressource.style.display='none'
  });
   boutonRessource.addEventListener('click', function(event) {
    event.stopPropagation();
    toggle(ressource);
    menu.style.display='none'
  });

  window.addEventListener('click', function(event) {
    if (!menu.contains(event.target) && !bouton.contains(event.target)) {
      menu.style.display = 'none';
    }
    if (!ressource.contains(event.target) && !boutonRessource.contains(event.target)) {
      ressource.style.display = 'none';
    }
  });
};
let nbBoeuf = document.getElementById('boeuf')
let nbPoisson = document.getElementById('poisson')
let nbCharbon = document.getElementById('charbon') 

let Boeuf = document.getElementsByClassName("Boeuf")
let BoeufTexte = Boeuf[0].textContent.split(' ');
let [boeufTotal, boeufMax] = nbBoeuf.textContent.split('/').map(Number);
maxb= 1

let Poisson = document.getElementsByClassName("Poisson")
let PoissonTexte = Poisson[0].textContent.split(' ');
let [poissonTotal, poissonMax] = nbPoisson.textContent.split('/').map(Number);
maxp= 3

let Charbon = document.getElementsByClassName("Charbon")
let CharbonTexte = Charbon[0].textContent.split(' ');
let [charbonTotal, charbonMax] = nbCharbon.textContent.split('/').map(Number);
maxc= 6


let Ressources = [
  {
    nom: BoeufTexte[0],
    total: boeufTotal,      
    max: boeufMax   
  },
  {
    nom: PoissonTexte[0],
    total: poissonTotal,
    max: poissonMax
  },
  {
    nom: CharbonTexte[0],
    total: charbonTotal,
    max: charbonMax
  }
];


function chRessources(ressources){
    nbBoeuf.innerHTML = `${ressources[0].total}/${ressources[0].max}`;
    nbPoisson.innerHTML = `${ressources[1].total}/${ressources[1].max}`;
    nbCharbon.innerHTML = `${ressources[2].total}/${ressources[2].max}`;
}
let boutonBoeuf = document.getElementById('bouton-boeuf')
let boutonPoisson = document.getElementById('bouton-poisson')
let boutonCharbon = document.getElementById('bouton-charbon')

boutonBoeuf.addEventListener('click', function(e) {
    if (Ressources[0].total > 0) {
        Ressources[0].total -= 1;
        chRessources(Ressources);
    } else {
        alert('Erreur: Pas assez de Boeufs');
    }
    e.preventDefault();
});

boutonPoisson.addEventListener('click', function(e) {
    if (Ressources[1].total >= 3) {
        Ressources[1].total -= 3;
        chRessources(Ressources);
    } else {
        alert('Erreur: Pas assez de Poissons');
    }
    e.preventDefault();
});

boutonCharbon.addEventListener('click', function(e) {
    if (Ressources[2].total >= 6) {
        Ressources[2].total -= 6;
        chRessources(Ressources);
    } else {
        alert('Erreur: Pas assez de Charbon');
    }
    e.preventDefault();
});