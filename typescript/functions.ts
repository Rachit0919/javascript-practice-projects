function addTwo(num: number): number{
    return num + 2;
    // return "hello"
}


function getUpper(val: string){
    return val.toUpperCase();
}

function signUpUserr(name: string, email: string,  isPaid: boolean = true){

}


let login = (name: string, email: string, isPaid: boolean = true) =>{}



addTwo(5)

getUpper("Rachit")

signUpUserr("Rachit", "rachit@gmail.com")

login("rachit", "Rachit@gmail.com")





// function getValue(myVal: number): boolean{
//     if(myVal > 5) return true;
//     else return "200 OK"
     
// }



// const heroes = ["thor","spiderman","ironman"] 

// heroes.map((hero)=>{
//     return `hero is${hero}`
// })



function consoleErro(errmsg: string):void{
    console.log(errmsg);
}


function handleError(errmsg: string):never{
    throw new Error(errmsg)
}
export{}