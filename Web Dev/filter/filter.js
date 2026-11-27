const myNums = [1,2,3,4,5,6,7,8,9,10]

const newNums = myNums.filter( (num)=> num >4)
// console.log(newNums);
const newNums1 = myNums.filter( (num)=> (num >4))
// console.log(newNums1 );
const newNums2 = myNums.filter( (num)=> {
    return num >4

})
// console.log(newNums2);




const books = [
    {
        title: "To Kill a Mockingbird",
        genre: "Fiction",
        publishYear: 1960,
        edition: "1st"
    },
    {
        title: "1984",
        genre: "Dystopian",
        publishYear: 1949,
        edition: "2nd"
    },
    {
        title: "Brave New World",
        genre: "Dystopian",
        publishYear: 1949,
        edition: "2nd" // Same as "1984"
    },
    {
        title: "Harry Potter and the Philosopher's Stone",
        genre: "Fantasy",
        publishYear: 1997,
        edition: "1st"
    },
    {
        title: "Sapiens: A Brief History of Humankind",
        genre: "Non-fiction",
        publishYear: 2011,
        edition: "1st"
    },
    {
        title: "The Subtle Art of Not Giving a F*ck",
        genre: "Non-fiction",
        publishYear: 2011,
        edition: "1st" // Same as "Sapiens"
    }
];

const userBooks = books.filter( (bk) => bk.genre == 'Dystopian')

const userBooks1 = books.filter( (bk) => bk.publishYear >= 2001)

console.log(userBooks1);
