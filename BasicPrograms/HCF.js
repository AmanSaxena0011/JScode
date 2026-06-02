import { log } from "node:console";

const hcf = (num1, num2) => {
let h =0;
    for (let i = 1; i <= num1 && i <= num2; i++) {
        if (num1 % i == 0 && num2 % i === 0)
            h =i;
    } return h;
}

log(hcf(60,72));