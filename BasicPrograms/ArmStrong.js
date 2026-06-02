// 153 == 1^3 + 5^3 + 6^3 = 153

let arm = num => {

    let cube = 0;
    while (num!=0) {
        rem = num % 10;  
        cube = cube + Math.pow(rem, 3);
        num = Math.floor(num / 10); 
    }
    console.log(cube);

}

arm(153);