// 1. Déclarer un prix unitaire et une quantité
let prixUnitaire = 250;
let quantite = 5;

// 2. Calculer le total et ajouter une taxe de 10 %
let sousTotal = prixUnitaire * quantite;
let taxe = sousTotal * 0.10;
let total = sousTotal + taxe;

// 3. Afficher le résultat avec deux décimales
console.log("Prix unitaire : " + prixUnitaire.toFixed(2) + " gourdes");
console.log("Quantité : " + quantite);
console.log("Sous-total : " + sousTotal.toFixed(2) + " gourdes");
console.log("Taxe (10 %) : " + taxe.toFixed(2) + " gourdes");
console.log("Total à payer : " + total.toFixed(2) + " gourdes");

// 4. Vérifier si le total dépasse 1000 gourdes
let depasse = total > 1000;

console.log(`Le total dépasse 1000 gourdes : ${depasse}`);