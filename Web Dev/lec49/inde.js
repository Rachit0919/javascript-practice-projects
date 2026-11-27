// let obj = {
//     age : 12,
//     wt: 68,
//     ht: 180
// };
// console.log(obj);
// obj.color  = "Red";
// console.log(obj);

// let src = {
//     age : 12,
//     wt: 68,
//     ht: 180
// };
// object cloning  method 1- with the help of spread operator(... inside curly braces)
// let dest = {...src};
// src.age = 55;
// console.log(dest);


// object cloning  method 2- with the help of Object.assign()

// let dest2 = Object.assign({}, src);
// src.age =  87;
// console.log(src);
// console.log(dest2);


// // object cloning  method 1- with the help of iteration

// let src = {
//     age : 12,
//     wt: 68,
//     ht: 180
// };
// let dest = {};
// for (let key in src){
//     let newKey = key;
//     let newValue = src[key];
//     dest[newKey] = newValue;
// }
// src.age = 43;

// let dest1 = {...src, dest};
// console.log(dest1);

// let dest2 = Object.assign({},src, dest);



// let obj = {
//     age : 12,
//     wt: 68,
//     ht: 180
// };

// let obj2 = {roll: 24, ...obj, salary: 500000};
// console.log(obj2);

// let obj1 = { x : 1, y : 2 };
// let obj2 = { z : 3 };

// // use the spread operator to add
// // members of obj1 and obj2 to obj3
// let obj3 = {...obj1, ...obj2};
// console.log(obj3);


let obj1 = { x : 1, y : 2 };
let obj2 = { z : 3 };

let printObject = (...obj1) =>{
    console.log(...obj1);
}
printObject(obj1);