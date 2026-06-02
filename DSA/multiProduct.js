/// arr = [1,2,3,4,5]

const { log } = require("node:console");

const multi = (arr) => {

    let max1 = -Infinity;
    let max2 = -Infinity;
    let min1 = Infinity;
    let min2 = Infinity;

    for (let num of arr) {

        if (num > max1) {
            max2 = max1;
            max1 = num;
        }
        else if (num > max2) {
            max2 = num;
        }

        if (num < min1) {
            min2 = min1;
            min1 = num;
        }
        else if (num < min2) {
            min2 = num;
        }
    }
    return Math.max(max1 * max2, min1 * min2);
}

log(multi([1, 2, 3, 4, 5]));
log(multi([1, 2, 3, 4, 5, -5, -4, -3, -2, -1, -8, -9]));



/// sorting of Array

const sortmulti = (arr) => {
    arr.sort((a, b) => a - b);
    let length = arr.length;

    product1 = arr[length - 1] * arr[length - 2];
    product2 = arr[0] * arr[1];

    return Math.max(product1, product2);
}

console.log(sortmulti([1, 2, 3, 4, 5, -5, -4, -3, -2, -1, -8, -9]));