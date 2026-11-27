// let obj1 = {
//     name: "Rachit",
//     // if key has space between it, then use double quotes while creation
//     "full name" : "Rachit Joshi",
//     age : 21,
//     weight : 58
// }
// console.log(obj1);


// let obj = {
//     name: "Rachit",
//     // if key has space between it, then use double quotes while creation
//     "full name" : "Rachit Joshi",
//     age : 21,
//     heigth : "5ft 9inches",
//     weight : 58,
//     greet : function(name = "guest"){
//         console.log("Hello!," + name+ " Whats'up lovely people");
//     }
// };
// console.log(obj);
// obj.greet("Rachit");
// console.log(typeof(obj));






// creation of array using [] literal

// let arr = [1,2,34,5,6];
// // console.log(arr);

// // creation of array using array constructor

// let brr = new  Array("Rachit" , 1 , true , )
// brr.shift();
// console.log(brr);
// brr.unshift("Rachit Joshi ")
// brr.push(20);
// brr.push(40);
// brr.push(70);
// // console.log(brr.slice(2,4));

// brr.splice(1,1,100)
// brr.splice(1,2,"Nitin")
// brr.splice(2,0,"Sharma")

// console.log(brr);

// brr.push("Joshi")
// console.log(brr  );
// brr.pop();
// console.log(brr  );
// console.log(brr);

// console.log(typeof(arr) +"  ,"  + typeof(brr));



// let arr = [10, 20, 30];

// let ansArray = arr.map((number) =>{
//     return number * number;
// });

// let printArray = arr.map((number, index) =>{
//     console.log(number + " " +  index);
// })
// console.log(ansArray);






// let arr = [10,20, 30, 11, 21, 44, 51];
// let evenArray = arr.filter((number) =>{
    // if(number %2  === 0){
    //     return true;
    // }
    // else
    //     return false;
//     return number%2 === 0; 
// });

// console.log(evenArray);



// let arr = [1,2, 'Rachit' , 'kunal', null];

// let ans = arr.filter((value) => {
    // if(typeof(value) == 'number')
    //     return true;
//     return typeof(value) == 'number';
// });

// console.log(ans);




// let arr = [10,20,30,40];
// let ans = arr.reduce((acc,curr)=>{
//     return acc + curr;
// },0);
// console.log(ans);

// let arr = [9,1,6,2,34,65];
// let arr = [9,1,7,4,2,8];
// arr.sort();
// // arr.sort((a,b)=> a -b);
// console.log(arr);
// console.log(arr.indexOf(1));


// let arr = [10,20,30];
// arr.forEach((value,i) =>{
//     console.log(value, i );
// })



// let obj = {
//     name: "Rachit",
//     // if key has space between it, then use double quotes while creation
//     "full name" : "Rachit Joshi",
//     age : 21,
//     heigth : "5ft 9inches",
//     weight : 58,
//     greet : function(name = "guest"){
//         console.log("Hello!," + name+ " Whats'up lovely people");
//     }
// };
// for(let key in obj){
//     console.log(key, obj[key]);
// }



// let arr = [10,20,30,40];
// for(let value of arr){
//     console.log(value);
// }



// let fullName = 'Rachit Joshi'
// for(let value of fullName){
//     console.log(value);
// }


