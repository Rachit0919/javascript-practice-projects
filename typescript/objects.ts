// const User = {
//     name: "Rachit",
//     email: "rachit@joshi.com",
//     isActive: true
// }

// function createUser({name: string , isPaid: boolean}){}

// let newUser = {
//     name:"Rachit",
//     isPaid: false, 
//     email: "rachit@gmail.com"
// }

// type User = {
//     name:string,
//     isPaid: boolean, 
//     email: string
// }

// function newUsers(user: User){
//     console.log(user.name);
// }
// newUsers({name:'Vansh', isPaid: true, email: "vansh@primenumber.com"})

// createUser(newUser)

// createUser({name: "Rachit", isPaid: false})
// // function createCourse():{name: string, price: number}{
// //     return {name: "reactjs", price: 398}
// // }
// function createCourse():object{
//     return {name: "reactjs", price: 398}
// }

type User = {
    readonly _id: string,
    name: string,
    email: string, 
    isActive : boolean,
    creditCardDetail?: number // ?before : stands for optional
}

let myUser: User = {
    _id: "12345",
    name: "rachit",
    email: "rachit@r.com",
    isActive: true
}

myUser.email = "rachit@joshi.com"
// myUser._id = "456789"   ///throwing error because it is only readonly property

type cardNumber = {
    cardnumber: string
}
type cardDate = {
    carddate: string
}

type cardDetails = cardNumber & cardDate & {
    cvv: number
}