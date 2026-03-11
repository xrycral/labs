// Create an "infinite factory" of random numbers from 1 to 10
function* makeRandomNumbers() {
    while (true) {
        yield Math.floor(Math.random() * 10) + 1;
    }
}

// Export the function
module.exports = { makeRandomNumbers };