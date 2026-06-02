// str = amansaxena
// 1. Count number of duplicate and remove those
// 2. remove additional duplicate value , it should have unique value only

const findDup = str => {
    const map = new Map();
    const dupliRemoved = [];

    for (let c of str) {
        map.set(c, (map.get(c) || 0) + 1);
    }
    console.log(map);


    for (let [k, v] of map) {
        if (v > 1) {
            console.log([k, v]);
            map.delete(k);
        } dupliRemoved.push(k);
    } return dupliRemoved.join('');
}

console.log(findDup('amansaxena'));