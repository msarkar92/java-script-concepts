// // LRU Cache implementation using Doubly Linked List and Map
// class Node {
//     constructor(key, value) {
//         this.key = key;
//         this.value = value;
//         this.prev = null;
//         this.next = null;
//     }
// }

// class LRUCache {
//     constructor(capacity) {
//         this.capacity = capacity;
//         this.map = new Map();
//         this.head = new Node(null, null); // Dummy head
//         this.tail = new Node(null, null); // Dummy tail
//         this.head.next = this.tail;
//         this.tail.prev = this.head;
//     }

//     // Move node to front (most recently used)
//     _moveToFront(node) {
//         this._removeNode(node);
//         this._addNode(node);
//     }

//     // Add node right after head
//     _addNode(node) {
//         node.prev = this.head;
//         node.next = this.head.next;
//         this.head.next.prev = node;
//         this.head.next = node;
//     }

//     // Remove node from list
//     _removeNode(node) {
//         node.prev.next = node.next;
//         node.next.prev = node.prev;
//     }

//     get(key) {
//         if (!this.map.has(key)) return -1;
//         const node = this.map.get(key);
//         this._moveToFront(node);
//         return node.value;
//     }

//     put(key, value) {
//         if (this.map.has(key)) {
//             const node = this.map.get(key);
//             node.value = value;
//             this._moveToFront(node);
//         } else {
//             if (this.map.size >= this.capacity) {
//                 // Remove least recently used
//                 const lru = this.tail.prev;
//                 this._removeNode(lru);
//                 this.map.delete(lru.key);
//             }
//             const newNode = new Node(key, value);
//             this._addNode(newNode);
//             this.map.set(key, newNode);
//         }
//     }

//     // For demonstration: returns the least recently used item's key
//     getLRUKey() {
//         return this.tail.prev.key;
//     }
// }

// // Example usage:
// const lru = new LRUCache(3);
// lru.put('a', 1);
// lru.put('b', 2);
// lru.put('c', 3);
// lru.get('a'); // Access 'a', now 'b' is LRU
// lru.put('d', 4); // Evicts 'b'
// console.log('Least Recently Used Key:', lru.getLRUKey()); // Should print 'c'


// function showArray(arr, dept = 1) {
//     console.log("input ", arr, "dept = ", dept);
//     if (dept === 0) return arr;
//     result = [];
//     for (let item of arr) {
//         if (Array.isArray(item) && dept > 0) {
//             console.log(item);
//             result.push(...showArray(item, dept - 1));
//         } else {
//             console.log("else ", item);
//             result.push(item);
//         }
//     }
//     console.log("result = ", result);
//     return result;
// }

// const arr = [1, 2, [3, 4, 5], 6, [7, [8, 9, 10]], 11];


// console.log("Actual ARR = ", arr);
// console.log("OP - ", showArray(arr, 2));


// const arr = [1, 2, [3, 4, 5], 6, [7, [8, 9, 10]], 11];


// console.log("Actual ARR = ", arr);
// console.log("OP - ", showArray(arr, 2));
// ...existing code...

// Replaced the above with a corrected implementation:
function flattenWithDepth(array, depth = 1) {
    // depth <= 0 -> no flattening
    if (!Array.isArray(array)) return [array];
    if (depth <= 0) return array.slice(); // return shallow copy

    let result = [];
    for (const item of array) {
        if (Array.isArray(item) && depth > 0) {
            result.push(...flattenWithDepth(item, depth - 1));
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
