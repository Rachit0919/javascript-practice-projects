

// async function getData(){
//     setTimeout(() => {
//         console.log("I am inside set Timeout block");
//     }, 3000);
// }

// let output = getData();


async function getData(){
    // get request - asynchronous
    let response = await fetch('https://jsonplaceholder.typicode.com/todos/albums');
    
    // parses json - asynch

    let data = await response.json();
    console.log(data);
    
}

getData();