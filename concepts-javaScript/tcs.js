let List = [{ name: 'A', id: 1 }, { name: 'B', id: 2 }, { name: 'C', id: 3 }, { name: 'B', id: 2 }, { name: 'A', id: 1 }]

// let unique_values = new Set(List)
// console.log(unique_values);

let unique_values = List.filter((item, index, self) => self.findIndex(i => i.id === item.id) === index);

console.log(unique_values);


// I did the following

// let map1 = new Map();
// for (let item of List) {
//     if (!map1.get(item.id)) {
//         map1.set(item.id, item.name)
//     }
// }

// console.log(map1);

