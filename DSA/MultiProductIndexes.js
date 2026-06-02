let arr = [1, 2, 3, -5, 7, 4, 25, 1, -12, -10];

let max1 = -Infinity;
let max2 = -Infinity;
let min1 = Infinity;
let min2 = Infinity;
let max1Idx, max2Idx, min1Idx, min2Idx;

for (let [i, num] of arr.entries()) {

    if (num > max1) {
        max2 = max1;
        max2Idx = max1Idx;
        max1 = num;
        max1Idx = i;
    }
    else if (num > max2) {
        max2 = num;
        max2Idx = i;
    }

    if (num < min1) {
        min2 = min1;
        min2Idx = min1Idx;
        min1 = num;
        min1Idx = i;
    }
    else if (num < min2) {
        min2 = num;
        min2Idx = i;
    }

}
let maxProduct = Math.max((max1 * max2), (min1 * min2));

console.log(maxProduct);

let indexes = ((max1 * max2) > (min1 * min2)) ? [max1Idx, max2Idx] : [min1Idx, min2Idx];

console.log(indexes);




