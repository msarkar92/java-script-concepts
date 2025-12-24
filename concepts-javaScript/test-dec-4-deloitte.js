const users = [
    { name: "Arjun", age: 29 },
    { name: "Maya", age: 34 },
    { name: "Saanvi", age: 27 },
    { name: "Kabir", age: 31 }
];

users[1].age = 20;
users[1].address = 'HYD';
console.log(users);

// users.forEach(item => {
//     if (item.age < 30)
//         console.log(item.name)
// });

for (let item of users) {
    if (item.age < 30)
        console.log(item.name)
}

