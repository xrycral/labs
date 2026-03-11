// Подключаем твою библиотеку
const myLib = require('library');

// --- Program Execution ---

// Turn on our number factory
let myNumberMachine = myLib.makeRandomNumbers();

// Start the timer function for 1 second
myLib.workWithTimer(myNumberMachine, 1);