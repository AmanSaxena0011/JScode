let arrsort = (arr) => {
    let sorted = [];

    let l = arr.length;

    for (let i = l - 1; i >= 0; i--) {
        sorted.push(arr[i]);
    }
    return sorted.join('');
}

console.log(arrsort('abcdefgh'));
console.log(arrsort([1,2,3,4,5,6,7,8]));

arr.reverse();

console.log(arr);