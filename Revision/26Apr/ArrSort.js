const arr = [5, 3, 1, 6, 4, 8, 12, 1, 6, 23];

let nodup = [... new Set(arr)];
console.log(nodup);

nodup.sort((a, b) => a - b);

console.log(nodup);

// ---------------

let arr2 = [];

for (let n1 of arr) {
    if (!arr2.includes(n1)) {
        arr2.push(n1);
    }
}

console.log('arr2 removed dup' + arr2);


for (let i = arr.length - 1; i >= 0; i--) {
    console.log(arr[i]);
}