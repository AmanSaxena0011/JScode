// // console.log("test code");

// // large arr = multiply gets max  [1,2,4,6,2,3]

// let arr = [1, 2, 3, 5, 2, 8]
// //8*5 == 40
// let max = arr[0];
// let maxMinusOne = arr[0];
// multiply = (arr) => {
//     for (let i = 0; i <= arr.length; i++) {
//         if (arr[i] > max) {
//             max = arr[i]; //8
//         }
//     } console.log(max);
//     console.log(maxMinusOne);

// }

// multiply(arr);


const { log } = require('console');
const fs = require('fs');

const data = fs.readFileSync('log.txt', 'utf-8');
// console.log(data);

let LogInfoLevelCount = data.split('[INFO]').length-1;
let LogErrorLevelCount = data.split('[ERROR]').length-1;
let LogWARNLevelCount = data.split('[WARN]').length-1;

console.log(` [INFO] count ${LogInfoLevelCount},
   [ERROR] count ${LogErrorLevelCount},
   [WARN] count ${LogWARNLevelCount}`);






