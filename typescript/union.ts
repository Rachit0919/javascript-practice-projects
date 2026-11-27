let score: number | string = 33;

score = 44;
score = "55"


type User  = {
    name: string,
    id: number
}
type Admin  = {
    username: string,
    id: number
}


let rachit: User | Admin = {
    name: "rachit", id: 334
}

rachit = {username: "rj", id: 334}


// function getDbId(id: number | string){   // | is union, it is used when we are not sure if only a single data type will return

//     console.log(`DB id is: ${id}`);
// }

getDbId(3)
getDbId("3")

function getDbId(id: number | string){

    if (typeof id === "string") {
        id.toLowerCase()    
    }
    else id + 2
}


const data: number[] = [1,2,3]
const data2: string[] = ['1','2','3']
const data3: string[] | number[] = ['1','2','3']   // all elements of the array should be either number or string, mixing of elements of different data types is not allowed in this case

const data4: (string | number)[] = ['1','2','3'] // it is not necessary that  all elements of the array should be either number or string, mixing of elements of different data types is allowed in this case


// let pi: 3.14 ;
// pi = 5;   // we can assign fix values to a variable 

let seatAllotment: "aisle" | "middle" | "window "
seatAllotment = "aisle"
// seatAllotment = "crew" // this will throw an error
export{}