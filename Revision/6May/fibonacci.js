// 0 1 1 2 3 5 8 13 21 .....


fibonacci = () => {

    let a = 0;
    let b = 1;
    let range = 0;
    while (range <= 10) {
        console.log(a);   //0 , 1  
        let sum = a + b;    // 1 , 2
        a = b;    // 1 
        b = sum;  // 1
        range++;
    }
}


fibonacci();

