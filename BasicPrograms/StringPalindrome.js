// str = amma

const checkpal = (str)=>{
    let l = str.length;
    for(let i =0; i<l;i++){
        if (str[i] !== str[l-1-i])
         return false;        
    } return true;

}

console.log(checkpal('amma'));
