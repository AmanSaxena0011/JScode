const Primecheck = (num) => {

    if (num <= 1) return false;
    for (let i = 2; i <= Math.sqrt(num); i++) {
        if (num % i === 0) {return false};
    }
    return true;
}


console.log(Primecheck(0));   // false
console.log(Primecheck(1));   // false
console.log(Primecheck(2));   // true
console.log(Primecheck(-4));  // false
console.log(Primecheck(13));  // true
console.log(Primecheck(57));  // false
console.log(Primecheck(-5));  // false
