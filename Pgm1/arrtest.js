//  large arr = multiply gets max  [1,2,4,6,2,3]

const { log } = require("node:console");

let arr = [1, 2, 3, 5, 2, 8, 12 ,15]
//8*5 == 40
let max = arr[0];
let maxMinusOne = arr[0];
multiply = (arr) => {
    for (let i = 0; i <= arr.length; i++) {
        if (arr[i] > max) {
            max = arr[i]; //8

        }
    } console.log(max);
    
    arr.splice(arr.indexOf(8),1);
    for (let i = 0; i <= arr.length; i++) {
        if (arr[i] > maxMinusOne) {
            maxMinusOne = arr[i]; 
        }
    }             console.log(maxMinusOne);

}

multiply(arr);