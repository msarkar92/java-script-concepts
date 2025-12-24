function flattenWithDepth(array, depth = 1) {
    // depth <= 0 -> no flattening
    // if (!Array.isArray(array)) return [array];
    if (depth <= 0) return array.slice(); // return shallow copy

    let result = [];
    for (const item of array) {
        if (Array.isArray(item) && depth > 0) {
            result.push(...flattenWithDepth(item.slice(), depth - 1));
        } else {
            result.push(item);
        }
    }
    return result;
}

const arr = [1, 2, [3, 4, 5], 6, [7, [8, 9, 10]], 11];

console.log('Original:', arr);
console.log('Flatten depth=1:', flattenWithDepth(arr, 1)); // [1,2,3,4,5,6,7,[8,9,10],11]
console.log('Flatten depth=2:', flattenWithDepth(arr, 2)); // [1,2,3,4,5,6,7,8,9,10,11]

let resArr = flattenWithDepth(arr, 2);

// console.log('Flatten depth=2:', JSON.stringify(resArr));