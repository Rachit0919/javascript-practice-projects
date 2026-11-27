const uno = () => {
    return "I am one";
    
};
// const dos = () => {
//     setTimeout(() => {
//         return "I am two";
//     }, 3000);
    
// };


const dos = () => {
    return new Promise((resolve, reject) =>{
        setTimeout(() => {
            resolve("I am two");
        }, 3000);
    });
};


const tres = () => {
    return "I am three";
    
};

const callMe = async () => {
    let valOne = uno();
    console.log(valOne);

    let valtwo = await dos();
    console.log(valtwo);

    let valthree = tres();
    console.log(valthree);
};

callMe()





fetch("https://api.chucknorris.io/jokes/random")
.then((Response) =>{
    return Response.json();
})
.then((data) =>{
    var joke = data.value;
    console.log("Joke", joke);
})
.catch();