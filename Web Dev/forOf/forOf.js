// const map = new Map();

// map.set('In', 'India')
// map.set('USA', 'United States of America')
// map.set('Fr', 'France')

// for (const key of map) {
//     // console.log(key);
//     // console.log(value);
    
// }
// for (const [key, value] of map) {
//     console.log(key);
//     console.log(value);
    
// }

// const myObject = {
//     game1 : "NFS",
//     game2 : "GTA"
// }
// we cannot use forof loops of objects 
// for (const game of myObject) {
//     // console.log(game);
    
// }



const myObject2 = {
    js: 'Javascript',
    cpp: 'C++',
    py: 'python',
    rb: 'ruby'
}
for (const key in myObject2) {
    console.log(key);
    console.log(myObject2[key]);
    
}