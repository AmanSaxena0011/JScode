let arm = (num) => {

    let cube = 0;
    while (num != 0) {
        let n1 = num % 10;
        cube = cube + Math.pow(n1, 3);
        num = Math.floor(num / 10);
    }
    return cube;
}

console.log(arm(153));
