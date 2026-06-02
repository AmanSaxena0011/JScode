findDupChar = str => {
    const map = new Map();
    for (let c of str) {
        map.set(c, (map.get(c) || 0) + 1);
    }

    for (let [k, v] of map) {
        console.log([k, v]);
    }
}


findDupChar('amansaxena');