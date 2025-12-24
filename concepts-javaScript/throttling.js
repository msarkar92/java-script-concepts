// Throttling ensures that a function is called at most once in a specified time period,
// regardless of how many times it is invoked during that period.
// This is useful for scenarios like window resizing or scrolling events,
// where you want to limit the rate of function execution to improve performance.


function logMessage(msg) {
    console.log('Logged:', msg);
}

// Throttle function
function throttle(fn, delay) {
    let lastCall = 0;
    return function (...args) {
        // console.log('requestes --', ...args);
        const now = Date.now();
        if (now - lastCall < delay)
            return;
        lastCall = now;
        return fn(...args) // This is a callback function
        // return fn.apply(this, args)
        // above one is for arrow function
    }
}

// A callback function us passed as the first param
throttledLogMessage = throttle(logMessage, 2 * 1000);

// with arrow function, as arrow function's this pointer doesn't bind with called function we will have to add this code at line 21, iff we are using arrow func

// throttledLogMessage = throttle((msg) => { console.log('Logged:', msg) }, 2 * 1000);

throttledLogMessage("Msg 1");
throttledLogMessage("Msg 2");
throttledLogMessage("Msg 3");
throttledLogMessage("Msg 4");
throttledLogMessage("Msg 5");

setTimeout(() => {
    throttledLogMessage("Msg 6");
}, 3 * 1000);


