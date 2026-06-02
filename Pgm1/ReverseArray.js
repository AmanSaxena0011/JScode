let arr = [1,2,3,4,5,6];

arr.reverse();

console.log(arr);


//using loop
let reverArr2 = [];
for(let i = arr.length-1; i >=0; i --){
reverArr2.push(arr[i]);
}

console.log('-----------------');
console.log(reverArr2);


