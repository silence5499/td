// Afficher les nombres de 1 à 50
for (let i = 1; i <= 50; i++) {

    // Multiple de 3 et de 5
    if (i % 3 === 0 && i % 5 === 0) {
        console.log("FizzBuzz");
    }

    // Multiple de 3
    else if (i % 3 === 0) {
        console.log("Fizz");
    }

    // Multiple de 5
    else if (i % 5 === 0) {
        console.log("Buzz");
    }

    // Sinon, afficher le nombre
    else {
        console.log(i);
    }
}