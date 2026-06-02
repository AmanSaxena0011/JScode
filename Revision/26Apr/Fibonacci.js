let fib = () => {

    let a = 0;
    let b = 1;
    let range = 0;

    while (range <= 10) {
        console.log(a);
        let temp = a + b;
        a = b;
        b = temp;
        range++;
    }

}


fib();