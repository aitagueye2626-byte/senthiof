// ============================================================
//  data.js  –  Remplace json-server par localStorage
//  La logique de l'application reste identique.
// ============================================================

// ---------- Données initiales (tirées de db.json) ----------
const DB_INITIALE = {
  utilisateurs: [
    { id: 1, email: "admin@senthiof.sn",   motdepasse: "1234", nom: "Aita GUEYE",  role: "admin"    },
    { id: 2, email: "client@senthiof.sn",  motdepasse: "1234", nom: "Coach Aly",   role: "client"   },
    { id: 3, email: "modou@senthiof.sn",   motdepasse: "1234", nom: "modou",       role: "mareyeur" },
    { id: 6, email: "bathie@senthiof.sn",  motdepasse: "1234", nom: "BATHIE",      role: "mareyeur" }
  ],
  produits: [
    { id: 1,  nom: "Thiof",      prix: 4000  },
    { id: 2,  nom: "Yakh",       prix: 2000  },
    { id: 3,  nom: "Capitaine",  prix: 2200  },
    { id: 4,  nom: "Carpe",      prix: 1800  },
    { id: 5,  nom: "Sole",       prix: 2800  },
    { id: 6,  nom: "Mereug",     prix: 1400  },
    { id: 7,  nom: "Yarang",     prix: 1200  },
    { id: 8,  nom: "Seude",      prix: 1500  },
    { id: 9,  nom: "Crevette",   prix: 4500  },
    { id: 11, nom: "Sardinelle", prix: 800   },
    { id: 12, nom: "Maquereau",  prix: 1100  },
    { id: 13, nom: "Barracuda",  prix: 2600  },
    { id: 14, nom: "Dorade",     prix: 3000  },
    { id: 15, nom: "Mérou",      prix: 4000  },
    { id: 16, nom: "Langouste",  prix: 8000  },
    { id: 17, nom: "Poulpe",     prix: 2000  },
    { id: 18, nom: "Calamars",   prix: 2300  },
    { id: 19, nom: "Pagre",      prix: 2700  },
    { id: 20, nom: "Daurade",    prix: 3200  },
    { id: 21, nom: "Mulet",      prix: 1300  },
    { id: 22, nom: "Requin",     prix: 1600  },
    { id: 23, nom: "Raie",       prix: 1400  },
    { id: 24, nom: "Tilapia",    prix: 1000  },
    { id: 25, nom: "Silure",     prix: 900   },
    { id: 26, nom: "Yett",       prix: 15000 }
  ],
  transactions: [
    { id: 17, client: "Demba",     produit: "YABOY",    quantite: 20, prix: 12000, total: 240000, date: "13/06/2026", statut: "Livrée"     },
    { id: 18, client: "Demba",     produit: "seude",    quantite: 30, prix: 1500,  total: 45000,  date: "13/06/2026", statut: "Livrée"     },
    { id: 21, client: "tata",      produit: "yarang",   quantite: 2,  prix: 1200,  total: 2400,   date: "14/06/2026", statut: "Livrée"     },
    { id: 22, client: "diop",      produit: "mereug",   quantite: 2,  prix: 1400,  total: 2800,   date: "14/06/2026", statut: "Livrée"     },
    { id: 24, client: "Coach Aly", clientEmail: "client@senthiof.sn", produit: "Thiof",    quantite: 5, prix: 3500, total: 17500, date: "17/06/2026", statut: "En attente" },
    { id: 26, client: "Coach Aly", clientEmail: "client@senthiof.sn", produit: "Poulpe",   quantite: 3, prix: 2000, total: 6000,  date: "17/06/2026", statut: "En attente" },
    { id: 27, client: "Coach Aly", clientEmail: "client@senthiof.sn", produit: "Langouste",quantite: 7, prix: 8000, total: 56000, date: "17/06/2026", statut: "En attente" }
  ],
  paniers: [],
  stocks: [
    { id: 1,  nom: "Thiof",      disponible: 200 },
    { id: 2,  nom: "Yakh",       disponible: 150 },
    { id: 3,  nom: "Capitaine",  disponible: 80  },
    { id: 4,  nom: "Carpe",      disponible: 130 },
    { id: 5,  nom: "Sole",       disponible: 252 },
    { id: 6,  nom: "Mereug",     disponible: 60  },
    { id: 7,  nom: "Yarang",     disponible: 400 },
    { id: 8,  nom: "Seude",      disponible: 50  },
    { id: 9,  nom: "Crevette",   disponible: 90  },
    { id: 11, nom: "Sardinelle", disponible: 500 },
    { id: 12, nom: "Maquereau",  disponible: 300 },
    { id: 13, nom: "Barracuda",  disponible: 45  },
    { id: 14, nom: "Dorade",     disponible: 120 },
    { id: 15, nom: "Mérou",      disponible: 30  },
    { id: 16, nom: "Langouste",  disponible: 20  },
    { id: 17, nom: "Poulpe",     disponible: 85  },
    { id: 18, nom: "Calamars",   disponible: 110 },
    { id: 19, nom: "Pagre",      disponible: 95  },
    { id: 20, nom: "Daurade",    disponible: 75  },
    { id: 21, nom: "Mulet",      disponible: 180 },
    { id: 22, nom: "Requin",     disponible: 40  },
    { id: 23, nom: "Raie",       disponible: 55  },
    { id: 24, nom: "Tilapia",    disponible: 220 },
    { id: 25, nom: "Silure",     disponible: 160 }
  ]
};

// ---------- Initialisation localStorage au premier lancement ----------
(function initialiserDB() {
  if (!localStorage.getItem("senthiof_init")) {
    Object.entries(DB_INITIALE).forEach(([cle, valeur]) => {
      localStorage.setItem("senthiof_" + cle, JSON.stringify(valeur));
    });
    localStorage.setItem("senthiof_init", "true");
  }
})();

// ---------- Helpers internes ----------
function lire(cle) {
  return JSON.parse(localStorage.getItem("senthiof_" + cle) || "[]");
}
function ecrire(cle, valeur) {
  localStorage.setItem("senthiof_" + cle, JSON.stringify(valeur));
}
function prochainId(liste) {
  return liste.length === 0 ? 1 : Math.max(...liste.map(e => e.id || 0)) + 1;
}
function simuler(valeur) {
  return Promise.resolve(valeur);
}

// ---------- Utilisateurs ----------
function getUtilisateurs() {
  return simuler(lire("utilisateurs"));
}

function connecterUtilisateur(email, motdepasse) {
  const users = lire("utilisateurs");
  const user = users.find(u =>
    u.email.toLowerCase() === email.toLowerCase() &&
    u.motdepasse === motdepasse
  );
  return simuler(user || null);
}

function ajouterUtilisateur(utilisateur) {
  const users = lire("utilisateurs");
  const nouveau = { ...utilisateur, id: prochainId(users) };
  users.push(nouveau);
  ecrire("utilisateurs", users);
  return simuler(nouveau);
}

function supprimerUtilisateur(id) {
  const users = lire("utilisateurs").filter(u => u.id !== id);
  ecrire("utilisateurs", users);
  return simuler({});
}

// ---------- Produits ----------
function getProduits() {
  return simuler(lire("produits"));
}

function ajouterProduit(produit) {
  const produits = lire("produits");
  const nouveau = { ...produit, id: prochainId(produits) };
  produits.push(nouveau);
  ecrire("produits", produits);
  return simuler(nouveau);
}

function modifierProduit(id, produit) {
  const produits = lire("produits").map(p => p.id === id ? { ...p, ...produit, id } : p);
  ecrire("produits", produits);
  return simuler(produit);
}

function supprimerProduit(id) {
  const produits = lire("produits").filter(p => p.id !== id);
  ecrire("produits", produits);
  return simuler({});
}

// ---------- Transactions ----------
function getTransactions() {
  return simuler(lire("transactions"));
}

function ajouterTransaction(transaction) {
  const transactions = lire("transactions");
  const nouvelle = { ...transaction, id: prochainId(transactions) };
  transactions.push(nouvelle);
  ecrire("transactions", transactions);
  return simuler(nouvelle);
}

function modifierTransaction(id, miseAJour) {
  const transactions = lire("transactions").map(t => t.id === id ? { ...t, ...miseAJour } : t);
  ecrire("transactions", transactions);
  return simuler(miseAJour);
}

function supprimerTransaction(id) {
  const transactions = lire("transactions").filter(t => t.id !== id);
  ecrire("transactions", transactions);
  return simuler({});
}

// ---------- Panier ----------
function getPanier() {
  return simuler(lire("paniers"));
}

function ajouterAuPanierAPI(article) {
  const paniers = lire("paniers");
  const nouveau = { ...article, id: prochainId(paniers) };
  paniers.push(nouveau);
  ecrire("paniers", paniers);
  return simuler(nouveau);
}

function supprimerArticlePanier(id) {
  const paniers = lire("paniers").filter(a => a.id !== id);
  ecrire("paniers", paniers);
  return simuler({});
}

function viderPanier() {
  ecrire("paniers", []);
  return simuler([]);
}

// ---------- Stocks ----------
function getStocks() {
  return simuler(lire("stocks"));
}

function modifierStock(id, miseAJour) {
  const stocks = lire("stocks").map(s => s.id === id ? { ...s, ...miseAJour } : s);
  ecrire("stocks", stocks);
  return simuler(miseAJour);
}
