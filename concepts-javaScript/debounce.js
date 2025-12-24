// Remember this story of a girl child, asking for chololates.
// Every time she asks, her mother says, "Wait for 10 mins, if you still want it, I'll give it to you."
// But if she keeps asking within that 10 mins, the timer resets to another 10 mins.
// Finally, when she stops asking for 10 mins, she gets the chocolates.


function searchData(...input) {
    console.log("Searching for", input);
}

// Debounce function 
function debounceMaker(func, delay) {
    let timeoutId;
    return function (...args) {
        clearTimeout(timeoutId); // Clear the previous timer
        timeoutId = setTimeout(() => {
            func(...args);
        }, delay);
    };
}

debounceSearchData = debounceMaker(searchData, 300); // returns a debounced version of searchData

// Simulating rapid calls to the debounced function

debounceSearchData('M', '345');
debounceSearchData('Mr', '345');
debounceSearchData('Mri', '345');
debounceSearchData('Mrin', '345');
setTimeout(() => {
    debounceSearchData('Mrinal', '345');
}, 500);

setTimeout(() => {
    debounceSearchData('Mrinal Sarkar', '345');
}, 1000);

