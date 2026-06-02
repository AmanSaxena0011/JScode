const largest = (arr)=>{
    let large=arr[0];
    for (let num of arr){
        if (num > large){
            large = num;
        }
    }
    return large;
}

console.log(largest([1,2,4,6,22,77,22,66,-333,53,12,76,223]));

const arr2 = [1,2,4,6,22,77,22,66,-333,53,12,76,223];
console.log(Math.max(...arr2));


