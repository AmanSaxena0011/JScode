const add = num => {
    let sum = 0;
    while (num>0) {

        rem = num % 10;
        num = Math.floor(num / 10);
        sum = sum + rem;
    }
    return sum;
}

console.log(add(153));
