// Ajouter les styles
var styleElement = document.createElement('style');
styleElement.textContent = `
  .notif-box {
    position: fixed;
    top: 20px;
    right: 20px;
    background: white;
    padding: 20px;
    border-radius: 15px;
    box-shadow: 0 5px 20px rgba(0,0,0,0.2);
    z-index: 10000;
    border-left: 4px solid #c9a24d;
    min-width: 300px;
  }
  
  .notif-title {
    font-weight: bold;
    color: #333;
    margin-bottom: 5px;
  }
  
  .notif-message {
    color: #666;
    font-size: 14px;
  }
  
  .modal-bg {
    position: fixed;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    background: rgba(0,0,0,0.5);
    z-index: 9999;
  }
  
  .modal-content {
    position: fixed;
    top: 50%;
    left: 50%;
    transform: translate(-50%, -50%);
    background: white;
    padding: 30px;
    border-radius: 20px;
    z-index: 10000;
    max-width: 400px;
    width: 90%;
    text-align: center;
  }
  
  .modal-icon {
    font-size: 50px;
    margin-bottom: 20px;
  }
  
  .modal-title {
    font-size: 24px;
    font-weight: bold;
    color: #333;
    margin-bottom: 15px;
  }
  
  .modal-message {
    color: #666;
    margin-bottom: 25px;
  }
  
  .modal-buttons {
    display: flex;
    gap: 10px;
    justify-content: center;
  }
  
  .modal-btn {
    padding: 12px 30px;
    border: none;
    border-radius: 10px;
    font-size: 16px;
    font-weight: 600;
    cursor: pointer;
  }
  
  .btn-oui {
    background: #c9a24d;
    color: white;
  }
  
  .btn-non {
    background: #e0e0e0;
    color: #333;
  }
`;
document.head.appendChild(styleElement);

// Afficher une notification
function afficherNotif(titre, message) {
  var notif = document.createElement('div');
  notif.className = 'notif-box';
  notif.innerHTML = '<div class="notif-title">' + titre + '</div><div class="notif-message">' + message + '</div>';
  
  document.body.appendChild(notif);
  
  setTimeout(function() {
    notif.remove();
  }, 3000);
}

// Afficher une modale de confirmation
function afficherConfirm(titre, message, callback) {
  var modalBg = document.createElement('div');
  modalBg.className = 'modal-bg';
  
  var modalContent = document.createElement('div');
  modalContent.className = 'modal-content';
  modalContent.innerHTML = '<div class="modal-icon">❓</div>' +
                           '<div class="modal-title">' + titre + '</div>' +
                           '<div class="modal-message">' + message + '</div>' +
                           '<div class="modal-buttons">' +
                           '<button class="modal-btn btn-non" id="btn-non">Annuler</button>' +
                           '<button class="modal-btn btn-oui" id="btn-oui">Confirmer</button>' +
                           '</div>';
  
  document.body.appendChild(modalBg);
  document.body.appendChild(modalContent);
  
  document.getElementById('btn-non').onclick = function() {
    modalBg.remove();
    modalContent.remove();
  };
  
  document.getElementById('btn-oui').onclick = function() {
    modalBg.remove();
    modalContent.remove();
    callback();
  };
  
  modalBg.onclick = function() {
    modalBg.remove();
    modalContent.remove();
  };
}

// Récupérer le panier
function getPanier() {
  var panier = localStorage.getItem('panier');
  if (panier) {
    return JSON.parse(panier);
  }
  return [];
}

// Sauvegarder le panier
function savePanier(panier) {
  localStorage.setItem('panier', JSON.stringify(panier));
}

// Ajouter un produit au panier
function ajouterAuPanier(produit) {
  var panier = getPanier();
  var existant = null;
  
  for (var i = 0; i < panier.length; i++) {
    if (panier[i].id === produit.id && panier[i].name === produit.name) {
      existant = panier[i];
      break;
    }
  }
  
  if (existant) {
    existant.quantite = existant.quantite + 1;
  } else {
    panier.push({
      id: produit.id || Date.now(),
      name: produit.name,
      price: produit.price,
      image: produit.image,
      categorie: produit.categorie || 'Bijoux',
      quantite: 1
    });
  }
  
  savePanier(panier);
  afficherNotif('✅ Article ajouté', produit.name + ' a été ajouté à votre panier');
  updatePanierCount();
}

// Supprimer un produit du panier
function supprimerDuPanier(id) {
  var panier = getPanier();
  var nouveauPanier = [];
  
  for (var i = 0; i < panier.length; i++) {
    if (panier[i].id !== id) {
      nouveauPanier.push(panier[i]);
    }
  }
  
  savePanier(nouveauPanier);
  updatePanierCount();
}

// Modifier la quantité
function modifierQuantite(id, quantite) {
  var panier = getPanier();
  
  for (var i = 0; i < panier.length; i++) {
    if (panier[i].id === id) {
      if (quantite <= 0) {
        supprimerDuPanier(id);
      } else {
        panier[i].quantite = quantite;
        savePanier(panier);
      }
      break;
    }
  }
  
  updatePanierCount();
}

// Vider le panier
function viderPanier() {
  afficherConfirm(
    'Vider le panier',
    'Voulez-vous vraiment vider votre panier ?',
    function() {
      localStorage.removeItem('panier');
      updatePanierCount();
      if (typeof afficherPanier === 'function') {
        afficherPanier();
      }
      afficherNotif('✅ Panier vidé', 'Votre panier a été vidé');
    }
  );
  return false;
}

// Calculer le total
function calculerTotal() {
  var panier = getPanier();
  var total = 0;
  
  for (var i = 0; i < panier.length; i++) {
    total = total + (panier[i].price * panier[i].quantite);
  }
  
  return total;
}

// Compter les articles
function compterArticles() {
  var panier = getPanier();
  var total = 0;
  
  for (var i = 0; i < panier.length; i++) {
    total = total + panier[i].quantite;
  }
  
  return total;
}

// Mettre à jour le compteur
function updatePanierCount() {
  var countElement = document.getElementById('panierCount');
  if (countElement) {
    var count = compterArticles();
    countElement.textContent = count;
    if (count > 0) {
      countElement.style.display = 'inline-block';
    } else {
      countElement.style.display = 'none';
    }
  }
}

// Initialiser au chargement
document.addEventListener('DOMContentLoaded', function() {
  updatePanierCount();
});