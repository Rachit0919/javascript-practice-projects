// Singleton => Object.obj1


// Object literals

const jsUser = {
    name: "Rachit",
    age: 18,
    height: 5.8,
    email: "rachit@google.com"
}

//how to access the values of keys

// console.log(jsUser.name);  // this is good but will not work in the case of key inside quotes like "name": "Rachit"

// console.log(jsUser["email"]);


// how to change values without declaring or changing key

jsUser.email = "rachit@gmail.com"
// console.log(jsUser["email"]);


// if I want that a objec will not get modified in future then we use freeze

// Object.freeze(jsUser);
jsUser.name = "Nitin"
// console.log(jsUser["name"]);  // It will not give any error but no changes will  be made

jsUser.greeting = function() {
    console.log("Hello JS user");
}

jsUser.greetingTwo = function(){
    console.log(`Hello JS user, ${this.name}`);
}


// console.log(jsUser.greeting());
// console.log(jsUser.greetingTwo());





// Singleton ( is created by Object constructor) 
// const tinderUser = new Object();


const tinderUser = {}
tinderUser.id = "123"
tinderUser.name = "Sammy"
tinderUser.isLoggedIn = false

const regularUser = {
    email: "someone@gmail.com",
    fullname: {
        userfullname:{
            firstname: "Rachit",
            lastname: "Joshi"

        }

    }
}

// how to access elements inside an object

// console.log(tinderUser);
// console.log(tinderUser.name);

// console.log(regularUser.fullname.userfullname);


// how to join two objects

const obj1 = { 1: "a", 2: "b"}
const obj2 = {3: "a", 4: "b"}

// const obj3  = {obj1, obj2}

const obj3 = Object.assign(obj1, obj2) /* here obj1 is target and object 2 is source basically jo obj1 me obj2 combine kr rhaa hai or wo hm obj3 var ke andar store krwa rhe hai*/

const obj4 = Object.assign({},obj1, obj2)  /* here  {}(new object)is target and obj1,obj2 are source basically jo obj1, obj2 is {}(new object)me combine kr rhaa hai or wo hm obj3 var ke andar store krwa rhe hai. */
// console.log(obj3);

// const obj5 = {...obj1, ...obj2} // ...is spread operator



// console.log(Object.keys(tinderUser));// return all keys of an object
// console.log(Object.values(tinderUser)); // return all values of an object
// console.log(Object.entries(tinderUser)); // return every key-value pair as an array


// console.log(tinderUser.hasOwnProperty('isLoggedIn'));// tell us where the key is declared or not



const course = {
    courseName : "JS in Hindi",
    price: "999",
    courseInstructor: "Rachit"
}

// course.courseInstructor
// pehle courseInstructor ki value print krane k lie
// console.log(course.courseInstructor);
// ye krna padta tha but ab const{courseInstructor} = course aise krke instructor(ya apni marzi se set kr skte hai kuch b) se hi print krwa skte hai this is also called destructuring
const{courseInstructor: instructor} = course 
// console.log(instructor);


