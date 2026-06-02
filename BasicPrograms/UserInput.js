import readline from 'readline';

const rl = readline.createInterface({
    input : process.stdin,
    output: process.stdout
});

rl.question('What is your name: ', function(name){console.log('welcome ' + name );
    rl.close();
})