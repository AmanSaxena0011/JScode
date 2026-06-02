const isPrime = num =>{

    if(num <= 1 )  return false;
    for(let i = 2; i <= Math.sqrt(num); i++){
        if (num%i===0) return false;
    }
return true;
}

let StartRange = 0;
let EndRange = 100;

for (let j = StartRange; j <=EndRange; j++){
    if(isPrime(j))
        console.log(j);     
}

