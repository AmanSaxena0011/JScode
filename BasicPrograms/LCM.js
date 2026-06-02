// LCM of 2 & 3 == 6

import { log } from "node:console";

const LCM = (num1,num2)=>{
let larger = Math.max(num1,num2);

    for(let i = larger; i<=(num1*num2); i++ ){
        if((i%num1==0) && (i%num2==0)){
            return i;
        }
    }
}
logLCM(2,3);


