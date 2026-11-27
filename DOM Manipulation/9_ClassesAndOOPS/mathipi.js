const descriptor = Object.getOwnPropertyDescriptor(Math, 'PI')

// console.log(descriptor);

// Object.defineProperty(Math, 'PI' ,{
//     writable: true
// })


const chai = {
    name: "Rachit",
    price: '250',
    temp: "hot"
}

Object.defineProperty(chai, "name",{
    enumerable: false
})

for (let [key, value] of Object.entries(chai)) {
    console.log(`${key} : ${value}`);
    
}

console.log("After setting enumerable as true");

Object.defineProperty(chai, "name",{
    enumerable: true
})

for (let [key, value] of Object.entries(chai)) {
    console.log(`${key} : ${value}`);
    
}
