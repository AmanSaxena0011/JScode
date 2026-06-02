const swap = (a, b) => {
    return [b, a];
}
console.log(swap(2, 6));


const swap2 = (a, b) => {

    a = a + b; //10 20
    b = a - b; // 10
    a = a - b;

    return [a, b];
}
console.log(swap2(10, 20));


const swap3 = (a, b) => {
    let temp = a;
    a = b;
    b = temp;

    return [a, b];
}
console.log(swap3(12, 21));

const swap4 = (a, b) => {

    a = a ^ b;
    b = a ^ b;
    a = a ^ b;

    return [a, b];
}
console.log(swap4(23, 40));


