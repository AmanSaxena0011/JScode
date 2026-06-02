let rev = (str)=>{
    return str.split('').reverse().join('');
}

console.log(rev('saxena'));

let rev2 = (str)=>{
let revstr='';
    for (let i = str.length-1; i>=0; i--){
revstr = revstr + str[i];
    }
return revstr;
}

console.log(rev2('saxena'));

