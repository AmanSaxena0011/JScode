
// str = abccdbasd
repeatcheck = (str) => {
    const map = new Map();
    for (let c of str) {
        map.set(c, (map.get(c) || 0) + 1);
    }
    console.log(map);

    for (let [k, v] of map) {
        if (v === 1)
            console.log(k);
    }
            console.log('====');


    for (let c of str) {
        if (map.get(c) === 1) 
            console.log(c);
            

    }
}


repeatcheck('aaabbccddeefwweeqqkdsds');