


// let firstPromise = new Promise((resolve, reject) => {
//     setTimeout(function sayName(){
//         console.log("My name is Rachit Joshi");
//     }, 10000);

//     return 1;

// });


// let promise1 = new Promise((resolve, reject) => {
//     let success  = false;
//     if(success){
//         resolve("Promise fullfilled");
//     }
//     else{
//         reject("Internal Server Error");
//     }
// });



// promise1.then((message)=>{
//     console.log("First msg: " + message);
//     return "Promise fullfilled second message" ;
// }).then((message)=>{
//     console.log("second msg: " + message);
//     return "Promise fullfilled second message" ;
// }).then((message)=>{
//     console.log("third msg: " + message);
//     return "Promise fullfilled second message" ;
// }).catch((error)=>{
//     console.error(error);
// }).finally((message)=>{
//     console.log("Main to final hun, always chalunga");
// })



let promise1 = new Promise((resolve, reject) => {
    setTimeout(resolve, 1000, "First");
})
let promise2 = new Promise((resolve, reject) => {
    setTimeout(resolve, 2000, "Second");
})
let promise3 = new Promise((resolve, reject) => {
    setTimeout(reject, 4000, "Third");
})

Promise.all([promise1, promise2, promise3])
.then((values)=>{
    console.log(values);
})
.catch((error)=>{
    console.error("error: " + error);
})








// promise1.then((message) => {
//     console.log("Then ka message is: "+ message);
// }).catch((error) => {
//     console.log("Error: " + error);
// })




