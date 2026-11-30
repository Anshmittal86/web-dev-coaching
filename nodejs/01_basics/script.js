const fs = require('node:fs');
// fs.writeFileSync('notes.txt', 'I am coming from the writeFileSync');
// fs.appendFileSync('notes.txt', '\nI am coming from the appendFileSync');
// fs.mkdirSync('games/snake/ludo', { recursive: true });
// fs.rmdirSync('./games/snake/ludo');
// fs.rmSync()
console.log('Script is started');

// Blocking code
// const notes = fs.readFileSync('notes.txt', 'utf-8');
// console.log(notes);

// Non - Blocking Code
fs.readFile('notes.txt', 'utf-8', function (error, data) {
	if (error) console.log(error);
	else console.log('Content: ', data);
});

console.log('Script is Ended');
