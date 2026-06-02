// 0 1 1 2 3 5 8 13...

let a = 0;
let b = 1;
let i = 0;
while (i <= 10) {
    let temp = a + b;
    console.log(a);
    a = b;
    b = temp;
    i++;
}