let anacheck = (str1, str2) => {

    //hello --> leloh

    if (str1.length !== str2.length) return false;
    
    const map = new Map();

    for (let c of str1) {
        map.set(c, (map.get(c) || 0) + 1);
    }

    for (let c1 of str2) {
        if (!map.has(c1) || (map.get(c1) === 0)) return false;
        map.set(c1, (map.get(c1) - 1));
    }
    return true;

}

console.log(anacheck('hello', 'olhel'));
