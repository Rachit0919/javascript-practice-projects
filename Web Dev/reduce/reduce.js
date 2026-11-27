const myNums = [1,2,3]

// const myTotal = myNums.reduce(function(acc, curr) {
//     console.log(`acc: ${acc} and curr: ${curr}`);
//     return acc + curr;
// })   // here, 0 is the starting value of the accumulator and we can set it as any value of our choice




const myTotal = myNums.reduce( (acc, curr) => acc + curr ,0)
// console.log(myTotal);



const shoppingCart = [

    {
        itemName: "js course",
        price : 2999
    },
    {
        itemName: "py course",
        price : 1999
    },
    {
        itemName: "ds course",
        price : 12999
    },
]

const totalPrice = shoppingCart.reduce((acc, item)=> acc + item.price , 0)
console.log(totalPrice);