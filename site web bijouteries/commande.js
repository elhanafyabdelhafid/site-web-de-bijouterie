// commandes.js - Système simple de commandes

function creerCommande(email, panier) {
  console.log('creerCommande appelée avec:', email, panier);
  
  if (!panier || panier.length === 0) {
    console.log('Panier vide');
    return null;
  }

  const commande = {
    id: Date.now(),
    numero: 'CMD-' + Date.now(),
    email: email,
    date: new Date().toLocaleDateString('fr-FR'),
    produits: [],
    total: 0,
    nbArticles: 0
  };

  // Copier les produits et calculer
  for (let i = 0; i < panier.length; i++) {
    commande.produits.push({
      id: panier[i].id,
      name: panier[i].name,
      price: panier[i].price,
      image: panier[i].image,
      categorie: panier[i].categorie,
      quantite: panier[i].quantite
    });
    commande.total = commande.total + (panier[i].price * panier[i].quantite);
    commande.nbArticles = commande.nbArticles + panier[i].quantite;
  }

  console.log('Commande créée:', commande);

  // Récupérer et sauvegarder
  let commandes = localStorage.getItem('commandes');
  if (commandes) {
    commandes = JSON.parse(commandes);
  } else {
    commandes = [];
  }

  commandes.push(commande);
  localStorage.setItem('commandes', JSON.stringify(commandes));
  
  console.log('Commandes sauvegardées:', commandes);

  return commande;
}

function getCommandesUtilisateur(email) {
  let commandes = localStorage.getItem('commandes');
  if (!commandes) {
    return [];
  }
  
  commandes = JSON.parse(commandes);
  let mesCommandes = [];
  
  for (let i = 0; i < commandes.length; i++) {
    if (commandes[i].email === email) {
      mesCommandes.push(commandes[i]);
    }
  }
  
  return mesCommandes;
}

function getToutesCommandes() {
  let commandes = localStorage.getItem('commandes');
  if (!commandes) {
    return [];
  }
  return JSON.parse(commandes);
}
function supprimerCommande(id) {
  let commandes = JSON.parse(localStorage.getItem("commandes")) || [];

  const index = commandes.findIndex(c => c.id === id);
  if (index === -1) return false;

  commandes.splice(index, 1);
  localStorage.setItem("commandes", JSON.stringify(commandes));

  return true;
}
function modifierCommande(id, modifications) {
  let commandes = JSON.parse(localStorage.getItem("commandes")) || [];

  const index = commandes.findIndex(c => c.id === id);
  if (index === -1) return false;

  commandes[index] = { ...commandes[index], ...modifications };
  localStorage.setItem("commandes", JSON.stringify(commandes));

  return true;
}
