// const promise1  = new Promise(function(resolve, reject){
//     setTimeout(() => {
//         console.log("Async task is completed");
//         resolve();
//     }, (1000));
// })

// promise1.then(()=>{
//     console.log("Promise consumed");
// })

// new Promise(function(resolve,reject){
//     setTimeout(() => {
//         console.log("Async task2");
//         resolve();
//     }, 1000);
// }).then(function(){
//     console.log("Promise 2 also consumed");
// })

// const promise3 = new Promise(function(resolve,reject){
//     setTimeout(() => {
//         resolve({username: "Chai", email: "chaiaurcode.com"})
//     }, 1000);
// })
// promise3.then(function(user){
//     console.log(user);
// })

// const promsie4 = new Promise(function(resolve,reject){
//     setTimeout(() => {
//         let error = false;
//         if(!error){
//             resolve({username: "Rachit", password : "123"})
//         }
//         else{
//             reject('ERROR: Something went wrong')
//         }
//     }, 1000);
// })
// promsie4.then((user)=>{
//     console.log(user);
//     return user.username;
// }).then((username)=>{
//     console.log(username);
// }).catch(function(error){
//     console.log(error);
// }).finally(()=> console.log("The promsise is either rejected or resolved"))


// const promise5 = new Promise(function(resolve,reject){
//     setTimeout(() => {
//         let error = true ;
//         if(!error){
//             resolve({username: "JS", password : "123"})
//         }
//         else{
//             reject('ERROR: JS went wrong')
//         }
//     }, 1000);
// })

// async function consumePromise5() {
//     try {
//         const response = await promise5;
//         console.log(response);
//     } catch (error) {
//         console.log(error);
//     }
    
// }
// consumePromise5();


async function getAllUsers(){
    try{
        const response = await fetch('https://jsonplaceholder.typicode.com/users')
        const data = await response.json();
        console.log(data);
    }
    catch(error){
        console.log("E: ", error);
    }
}

getAllUsers();

fetch('https://jsonplaceholder.typicode.com/users')
.then((response)=>{
    return response.json();
})
.then((data)=>{
    console.log(data);
})
.catch((error)=> console.log(error))