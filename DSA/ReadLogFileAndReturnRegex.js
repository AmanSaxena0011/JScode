// log.txt file read and return [INFO], [ERROR] and so on..
import fs from 'fs';

const data = fs.readFileSync('log.txt', 'utf-8');
// console.log(data);
const count = {};
let regex = /\[(.*?)\]/g;
let match;

while ((match = regex.exec(data)) !== null) {

    let level = match[1];

    count[level] = (count[level] || 0) + 1;

}
console.log(count);


