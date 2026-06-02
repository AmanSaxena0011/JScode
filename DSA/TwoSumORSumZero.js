// from array , find pair whose sum is zero.

const arr = [1, 2, 4, 6, 7];

// 1. Brute Force approach O(n^2)

for (let i = 0; i <= arr.length - 1; i++) {
    for (let j = 1; j <= arr.length; j++) {
        if (arr[i] + arr[j] === 9) {
            return console.log([arr[i], arr[j]]);
        }
    }
}


// 2. TWO Pointer approach  O log n
// const arr = [-5,-2, 1, 2, 4, 6, 7, 9, 12, 23,78];


let left = 0;
let right = arr.length - 1;

while (left < right) {
    let sum = arr[left] + arr[right];
    if (sum === 0)
        return console.log((arr[left], arr[right]));
    else if (sum > 0)
        right--;
    else left++;
}



// 3. Using Map O n
// const arr =  [1, 2, 4, 6, 7];;

const map = new Map();

for (let i = 0; i <= arr.length; i++) {

    let diff = 9 - arr[i];

    if (map.has(diff)) {
        console.log([map.get(diff), i]);
    }
    else {
        map.set(arr[i], i);
    }
}



