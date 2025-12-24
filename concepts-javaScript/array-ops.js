const myArr = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];

let sum = 0, initialValue = 0;


sum = myArr.reduce((accumulator, currentValue, currentIndex) => {
    console.log('Current Index:', currentIndex);
    if (currentIndex >= 7) {
        console.log('Adding:', currentValue);
        return accumulator + currentValue;
    }
    console.log('Skipping index:', currentIndex);
    return accumulator;
}, initialValue);

console.log('Sum of array elements:', sum); // 55

// Example of using Array.prototype.map to create a new array with each element doubled

// const doubledArr = myArr.map(num => num * 2);
// console.log('Doubled Array:', doubledArr); // [2, 4, 6, 8, 10, 12, 14, 16, 18, 20]

/* Closure example */

// function outer(value) {
//     function inner() {
//         console.log('value of x = ', value);
//     }; return inner;
// }

// Data protection
// Avoid polluting global namespace
// Function factory