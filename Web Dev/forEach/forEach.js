const coding = ['js', 'ruby', 'java', 'python', 'java ']


coding.forEach(function (item){
    // console.log(item);
})
coding.forEach((item)=>{
    // console.log(item +2);
})


// function print(item){
//     console.log(item, "is good");
// }

// coding.forEach(print)

coding.forEach((index,item,arr) => {
    // console.log(index,item,arr);
});


const myCoding = [
    {
        languageName: 'javascript',
        languageFileName: 'js'
    },

    {
        languageName: 'java',
        languageFileName: 'java'
    },

    {
        languageName: 'python',
        languageFileName: 'py'
    }
]

myCoding.forEach((item)=>{
    console.log(`${item.languageFileName} is file name`);
    console.log(`${item.languageName} is language name`);
    
})