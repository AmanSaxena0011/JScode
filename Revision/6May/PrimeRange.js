isPrime = (num) => {

    if (num < 2) return true;
    else {
        for (let i = 2; i <= (num / 2); i++)
            if (num % i === 0) return false;
    }
    return true;

}

// console.log(isPrime(2));

for (let start = 0; start <= 100; start++) {
    if (isPrime(start)) {console.log(start)};
}