

const arr = [1, 2, 3, 4, 5, 7, 12];    // sum 9

// for (let i = 0; i < arr.length; i++) {
//     for (let j = i + 1; j < arr.length - 1; j++) {
//         if (arr[i] + arr[j] == 9) {
//             console.log([i, j]);

//         }
//     }
// }


// two pointer approach - works only for sorted array

let left = 0;
let right = arr.length - 1;

while (left < right) {
    let sum = arr[left] + arr[right];
    if (sum === 9)
        return console.log(arr[left], arr[right]);
    else if (sum > 9) right--;
    else left++;
}



// Using Map

const map = new Map();

for (let i = 0; i < arr.length; i++){

let diff = 9 - arr[i];

if (map.has(diff)) {
     console.log(map.get(diff), i);
}
else {
    map.set(arr[i],i);
}
}
