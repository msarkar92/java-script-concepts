// test - grouping.js

const list = [{ name: "A", role: "dev" }, { name: "B", role: "qa" }, { name: "AA", role: "dev" }];

// expected output - { dev:["A"], qa:["B"] }

let groupped_list = new Map();

list.forEach(element => {
    if (groupped_list.get(element?.role) !== undefined) {
        groupped_list.set(
            element?.role,
            [...(groupped_list.get(element?.role) || []), element?.name]
        );

        // let list = groupped_list.get(element?.role);
        // list.push(element?.name);
        // groupped_list.set(element?.role, list);
    } else {
        groupped_list.set(element?.role, [element?.name])
    }
});

console.log(groupped_list);


/** Method 2  */

function groupBy(arr, key) {
    return arr.reduce((acc, item) => {
        (acc[item[key]] = acc[item[key]] || []).push(item);
        return acc;
    }, {});
}
// console.log(groupBy(list));
