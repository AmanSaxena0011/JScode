// str = "GeeksforGreeks"

const findLargestSub = (str) => {

    let start = 0;
    let end = 0;
    let maxLength = 0;
    let substr = new Set();

    while (end < str.length) {

        if (!substr.has(str[end])) {
            substr.add(str[end])
            maxLength = Math.max(maxLength, substr.size);
            end++;
        }
        else {
            substr.delete(str[start]);
            start++;
        }
    }
    return maxLength;
}

console.log(findLargestSub("Geeksforgeeks"));
