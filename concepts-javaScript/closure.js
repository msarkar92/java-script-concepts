// Example: Chained API calls using async/await
// The result of the first API call is used as input to the second API call
async function fetchChainedData() {
  try {
    // First API call: fetch a todo item
    const response1 = await fetch('https://jsonplaceholder.typicode.com/todos/1');
    if (!response1.ok) throw new Error('Failed to fetch first API');
    const todo = await response1.json();

    // Use the userId from the first API as input to the second API
    const userId = todo.userId;
    const response2 = await fetch(`https://jsonplaceholder.typicode.com/users/${userId}`);
    if (!response2.ok) throw new Error('Failed to fetch second API');
    const user = await response2.json();

    // Display combined result
    console.log('Todo:', todo);
    console.log('User for this todo:', user);
  } catch (error) {
    console.error('Chained fetch error:', error);
  }
}

// Call the async function
fetchChainedData();
// class LRU {
//   get() {}

//   put() {}
// }

// class MyNode {
//   // Properties with type annotations
//   value: string | undefined;
//   key: string | undefined;
//   next: MyNode | null | undefined;
//   prev: MyNode | null | undefined;

//   // Constructor
//   constructor(value: string) {
//     this.value = value;
//   }
// }


/** 

//Closure example
function outer(value) {
  function inner() {
    console.log('value of x = ', value);
  }; return inner;
}

// Data protection
// Avoid polluting global namespace
// Function factory

const fn1 = outer(20);
fn1();

const fn2 = outer(30);
fn2();

fn1();

*/

/**

// Callback example

function greet(name, callback) {
  console.log('Hi' + ' ' + name);
  callback();
}

const callBackImpl = function callMe() {
  console.log('I am callback function');
}

greet('Peter', () => { console.log('I am anonymous callback function') });

greet('John', callBackImpl);

*/


//promise example

const promise = new Promise((resolve, reject) => {
  const x = 10;
  const y = 20;
  if (x === y) {
    resolve();
  } else {
    reject();
  }
});

promise.then(() => {
  console.log('Success, x is equal to y');
}).catch(() => {
  console.log('Failed, x is not equal to y');
});

// Basic API call using fetch and promise
// This example fetches data from a public API and logs the result
fetch('https://jsonplaceholder.typicode.com/todos/1')
  .then(response => {
    if (!response.ok) {
      throw new Error('Network response was not ok');
    }
    return response.json();
  })
  .then(data => {
    console.log('Fetched data:', data);
  })
  .catch(error => {
    console.error('Fetch error:', error);
  });