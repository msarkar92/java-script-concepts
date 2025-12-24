const arr = [10, 12, 13, 10, 15, 13];

/* --- Method 1 --- */
console.log("arr = ", arr);

let clean_set = new Set(arr);

let arr2 = new Array(...clean_set);
// console.log(arr2);


/* ---- Method 2 ---- */
let unique = (input_arr) => [...new Set(input_arr)] // function definition
console.log(unique(arr));


/* --- Method 3 ---  */

let new_Arr = [];
for (let item of arr) {
    if (!new_Arr.includes(item))
        new_Arr.push(item);
}

console.log("New arr = ", new_Arr);


