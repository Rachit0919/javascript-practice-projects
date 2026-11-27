


const myArr = [0,1,2,3,4,5]
const myHeroes  = ["Shaktiman", "Bheem"]

const myArr2 = new Array(1,2,3,4)
// console.log(myArr[1]);
// console.log(myHeroes[1]);


// Array methods

// myArr.push(6)
// myArr.push(7)
// console.log(myArr);
// myArr.pop()
// console.log(myArr);
// myArr.unshift(8) // push the element at 0th index
// console.log(myArr);
// myArr.shift() // pop the element at 0th index
// console.log(myArr);



// console.log(myArr.includes(2)); // tell us whether 2 is present in the array
// console.log(myArr.indexOf(2)); // tell us index of  2, if present in the array


const newArr = myArr.join() // it will merge the myArr in newArr but will change its type to string

// console.log(myArr);
// console.log(newArr);
// console.log(typeof newArr); // output will be string


// slice, splice method of arrays


// console.log("A " , myArr);

// const myn1 = myArr.slice(1,3)
// console.log(myn1);

// console.log("B ", myArr);


// const myn2 = myArr.splice(1,3)  // splice manipulates the original array
// console.log("C ", myArr);
// console.log(myn2);



const marvelHeroes = ["Spiderman", "Ironman", "Hulk"]
const dcHeroes = ["Superman", "Flash", "Batman"]

// marvelHeroes.push(dcHeroes)

// console.log(marvelHeroes);
// console.log(marvelHeroes[3][2]);

// console.log(marvelHeroes.concat(dcHeroes));

const allHeroes = [...dcHeroes, ...marvelHeroes]
// console.log(allHeroes);


const anotherArray = [1,2,3,[4,5],6, [7,[8,9]]]

const flatArray = anotherArray.flat(Infinity) // this will make anotherArray in which there is no array inside 

// console.log(flatArray);



console.log(Array.isArray("Rachit")); // it'll check whether it is array or not
console.log(Array.from("Rachit")); // it will create it an array, but element should be single


let var1 = 100
let var2 = 200
let var3 = 300
console.log(Array.of(var1,var2, var3));
