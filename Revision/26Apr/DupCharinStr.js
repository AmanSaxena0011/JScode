let dupchk = str => {

    const map = new Map();
    const nondup =[];
    for (let c of str) {
        map.set(c, (map.get(c) || 0) + 1);
    }

    for (let [k, v] of map) {
        if(v>1){
            map.delete(k);}
            nondup.push(k);
        
    }
    return nondup.join('');

}

console.log(dupchk('amansaxena'));
