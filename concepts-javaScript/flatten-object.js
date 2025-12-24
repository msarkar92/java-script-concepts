/**
Your task is to flatten this object into a single-level object using dot notation,
but with the following rules:

✅ Rules

Nested object keys should be flattened using "."
Array indexes should be included using [index]
Ignore null and undefined values
Output must preserve original value types
Solution must work for any depth
**/


const input = {
    user: {
        name: "John",
        address: {
            city: "Kolkata",
            geo: { lat: 22.57, lng: 88.36 }
        }
    },
    skills: ["Angular", "RxJS"],
    projects: [
        { name: "A", year: 2022 },
        { name: "B", year: 2023 }
    ],
    active: true,
    metadata: null
};

function flattenObject2(obj, parentKey = '', result = {}) {
    // Ignore null or undefined
    if (obj === null || obj === undefined) return result;

    // Primitive value
    if (typeof obj !== 'object') {
        result[parentKey] = obj;
        return result;
    }

    // Handle arrays
    if (Array.isArray(obj)) {
        obj.forEach((item, index) => {
            const newKey = `${parentKey}[${index}]`;
            flattenObject2(item, newKey, result);
        });
        return result;
    }

    // Handle objects
    for (const key in obj) {
        const newKey = parentKey ? `${parentKey}.${key}` : key;
        flattenObject2(obj[key], newKey, result);
    }

    return result;
}


console.log(flattenObject2(input));


/*
Expected Output
{
  "user.name": "John",
  "user.address.city": "Kolkata",
  "user.address.geo.lat": 22.57,
  "user.address.geo.lng": 88.36,
  "skills[0]": "Angular",
  "skills[1]": "RxJS",
  "projects[0].name": "A",
  "projects[0].year": 2022,
  "projects[1].name": "B",
  "projects[1].year": 2023,
  "active": true
}
*/