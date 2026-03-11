// A function that takes numbers from the factory and runs for a given time
function workWithTimer(numberSource, secondsToRun) {
    // Calculate the exact millisecond when we need to stop
    let finishTime = Date.now() + (secondsToRun * 1000);
    
    let totalSum = 0;
    let stepCount = 0;

    console.log(`Starting! Will run for exactly ${secondsToRun} seconds...`);

    // Run the loop as long as the current time is less than the finish time
    while (Date.now() < finishTime) {
        // Get the next number
        let nextItem = numberSource.next();
        let currentNumber = nextItem.value;

        // Add to the sum and count the steps
        totalSum = totalSum + currentNumber;
        stepCount = stepCount + 1;
        
        // Calculate the average value
        let average = totalSum / stepCount;

        // Print the result of each step
        console.log(`Step: ${stepCount} | Value: ${currentNumber} | Total Sum: ${totalSum} | Average: ${average.toFixed(2)}`);
    }

    console.log("Stop! Time is up, program finished.");
}

// Export the function
module.exports = { workWithTimer };