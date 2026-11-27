const score: Array<number> = []
const names: Array<string> = []


function identityOne(val:boolean | number): boolean | number{
    return val
}
function identityTwo(val:any): any{
    return val
}
function identityThree<Type>(val:Type): Type{
    return val
}
function identityFour<T>(val:T): T{    // It can be anything in place of t but the word or letter should be same everywhere
    return val
}

interface bottle{
    brand: string,
    type: number
}

identityFour<bottle>({brand: "Coca Cola", type: 500})


function getSearchProducts<t>(products: t[]):t{
    return products[3]
}



const getMoreProducts = <t>(products: t[]): t =>{
    return products[4]
}
const getMoreProducts2 = <t,>(products: t[]): t =>{   // <t> is same is t alone but it is used in react other technologies so it we don't get confused that is any html tag like <p>
    return products[4]
}


interface Database{
    connection: string,
    username: string,
    password: string
}

function anotherFunction<T,U extends Database>(valOne:T, valTwo: U){
    return{
        valOne,
        valTwo
    }
}

anotherFunction(3,{connection:"1",username:"2", password: "3"})



interface Quiz{
    name: string,
    type: string
}

interface Course{
    name: string,
    author: string,
    subject: string
}

class Sellable<T>{
    public cart: T[] = []
    addToCart(product: T){
        this.cart.push(product)
    }
}
