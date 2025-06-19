console.log("test");

window.onload = function () {
  // --- MENU DÉROULANT ---
  const ressource = document.getElementById('Ressource');
  const boutonRessource = document.querySelector('#bouton-offrande-long');

  function toggle(el) {
    const isHidden = window.getComputedStyle(el).display === 'none';
    el.style.display = isHidden ? 'block' : 'none';
  }

  if (ressource && boutonRessource) {
    boutonRessource.addEventListener('click', function (event) {
      event.stopPropagation();
      toggle(ressource);
    });

    window.addEventListener('click', function (event) {
      if (!ressource.contains(event.target) && !boutonRessource.contains(event.target)) {
        ressource.style.display = 'none';
      }
    });
  }

  // --- GESTION DES RESSOURCES ---
  const Ressources = [];

  function parseRessource(className, id) {
    const classEl = document.getElementsByClassName(className);
    const idEl = document.getElementById(id);

    if (classEl.length === 0 || !idEl) return;

    const nom = className;
    const [total, max] = idEl.textContent.split('/').map(Number);
    Ressources.push({ nom, total, max });
  }

  parseRessource("Boeuf", "boeuf");
  parseRessource("Poisson", "poisson");
  parseRessource("Encre", "encre");
  parseRessource("Marbre", "marbre");
  parseRessource("Cereale", "cereale");
  parseRessource("Olive", "olive");
  parseRessource("Bouclier", "bouclier");

  console.log("Ressources initialisées :", Ressources);

  function chRessources(ressources) {
    ressources.forEach(r => {
      const el = document.getElementById(r.nom.toLowerCase());
      if (el) {
        el.textContent = `${r.total}/${r.max}`;
        console.log(`Mis à jour ${r.nom}: ${r.total}/${r.max} dans #${r.nom.toLowerCase()}`);
      } else {
        console.warn(`Élément manquant pour ${r.nom}`);
      }
    });
  }

  function setupButton(id, nom, cout) {
    const btn = document.getElementById(id);
    if (!btn) return;

    btn.addEventListener('click', function () {
      const ressource = Ressources.find(r => r.nom === nom);
      if (ressource && ressource.total >= cout) {
        ressource.total -= cout;
        chRessources(Ressources);
      } else {
        alert(`Pas assez de ${nom}`);
      }
    });
  }

  setupButton('bouton-boeuf', 'Boeuf', 1);
  setupButton('bouton-poisson', 'Poisson', 3);
  setupButton('bouton-encre', 'Encre', 1);
  setupButton('bouton-marbre', 'Marbre', 1);
  setupButton('bouton-cereale', 'Cereale', 1);
  setupButton('bouton-olive', 'Olive', 1);
  setupButton('bouton-bouclier', 'Bouclier', 1);

  // Compteur pour compétence
  let boeufsDepenses = 0;
  const boutonBoeuf = document.getElementById('bouton-boeuf');

  if (boutonBoeuf) {
    boutonBoeuf.addEventListener('click', function () {
      const boeuf = Ressources.find(r => r.nom === 'Boeuf');
      if (boeuf && boeuf.total >= 1) {
        boeufsDepenses += 3;
        console.log("Bœufs dépensés :", boeufsDepenses);

        if (boeufsDepenses >= 6) {
          if (typeof window.augmenterCompetence === 'function') {
            window.augmenterCompetence();
          } else {
            console.warn("Fonction augmenterCompetence non définie");
          }
          boeufsDepenses = 0;
        }
      }
    });
  }

  chRessources(Ressources);
};