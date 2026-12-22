// 1. Fonction estPair(n)
function estPair(n) {
    return n % 2 === 0;
}

console.log("1. Vérification de parité :");
console.log(estPair(6));  // true
console.log(estPair(5));  // false


// 2. Fonction maximum(a, b, c) sans Math.max
function maximum(a, b, c) {
    if (a >= b && a >= c) {
        return a;
    } 
    else if (b >= a && b >= c) {
        return b;
    } 
    else {
        return c;
    }
}

console.log("\n2. Le maximum est :");
console.log(maximum(15, 30, 20)); // 30 (b)


// 3. Fonction convertir(gourdes, taux)
function convertir(gourdes, taux) {
    return gourdes / taux;
}

console.log("\n3. Conversion en dollars :");
console.log(convertir(15000, 135).toFixed(2) + " dollars");


// 4. Fonction creerCompteur avec remise à zéro
function creerCompteur() {
    let compteur = 0;

    return {
        incrementer: function() {
            compteur++;
            return compteur;
        },

        afficher: function() {
            return compteur;
        },

        reinitialiser: function() {
            compteur = 0;
            return compteur;
        }
    };
}

// Création du compteur
let monCompteur = creerCompteur();

console.log("\n4. Gestion du compteur :");
console.log(monCompteur.incrementer());  // 1
console.log(monCompteur.incrementer());  // 2
console.log(monCompteur.incrementer());  // 3

console.log("Valeur actuelle :", monCompteur.afficher());

console.log("Remise à zéro :", monCompteur.reinitialiser());

console.log("Nouvelle valeur :", monCompteur.afficher());