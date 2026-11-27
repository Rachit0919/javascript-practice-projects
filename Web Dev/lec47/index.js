// class Human{
//     //properties
//     age ;
//     #wt = 80;
//     ht = 178;


//     constructor(newAge,newHeight,newWeight){
//         this.age = newAge;
//         this.ht =newHeight
//         this.#wt = newWeight;
//     }
//     // behaviour
//     #walking(){
//         console.log("I am Walking", this.#wt);
//     }

//     running (){
//         console.log("I am running");
//     }
//     get fetchWeight(){
//         return this.#wt;
//     }
//     set modifyWeight(val){
//         this.#wt = val;
//     }
// }

// let obj = new Human (50,190,101) ;
// console.log(obj.ht);
// console.log(obj.fetchWeight);


// obj.walking();


// let getAge = ()=>{
//     return 190;
// }
// function utility(name = "Rachit", age = getAge()){
//     console.log(name, " ", age);
// }

// utility();



// const student = {
//     firstName: 'Monica',
    
//     //accessor property(setter)
//     set changeName(newName) {
//         this.firstName = newName;
//     }
// };

// console.log(student.firstName); // Monica

// // change(set) object property using a setter


// console.log(student.changeName = 'Sarah'); // Sarah
// console.log(student.firstName);



// Object.defineProperty()

// const student = {
//     firstName : "Rachit",

// }

// Object.defineProperty(student,"getName",{
//     get : function(){
//         return this.firstName;
//     }
// })

// Object.defineProperty(student,"setName",{
//     set: function(newName){
//         this.firstName = newName;
//     }
// })

// console.log(student.getName);
// console.log(student.setName = "Nitin");
