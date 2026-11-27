// compile time erro

//syntax erro
//eg
// console.log(1;

// Runtime error
// console.log(x);

// try{
//     console.log("I'm inside the try block.");
//     console.log(1+1);
//     console.log("Try block ends here");
// }

// catch(e){ // here e is a variable and can be anything
//     // define krte h error and uske stah kya krna chahte h
//     // retry logic (any other logic)
//     // fallback mechanism if we have
//     // logging
//     // custom error

//     console.log("I'm inside catch block");
//     console.log("found an error " + e );
// }
// finally{
//     console.log("I will run everytime now matter what.");
// }



// try {
//     console.log(x);

// }
// catch(errorrr){
//     // console.log("Found an error");
//     throw new Error("First declare the variable, then try to print it.")
// }

// let errorCode = 100;
// if(errorCode == 100){
//     throw new Error("Invalid JSON");
// }

// try{
//     console.log(a);
// }
// catch(e){
//     console.log("Found an error: "+ e.message);
// }


// const number = 5;
// throw number/0;

// const number = 50;
// try {
//     if(number > 60){
//         console.log("Success");
//     }
//     else 
//     // user defined throw statement
//         {throw new ReferenceError("The number should be greater.");

//     }
//     console.log("hello");

// }
// catch(e){
//     console.log('Found an error');
//     console.log("Error message: " + e);
// }


// const number = 0;
// try {
//     throw new Error ("This is the throw");
// }
// catch(error){
//     console.log("Inside catch");
//     if(number + 8 > 10){
//         console.log("Error message: " + error);
//         console.log("Error resolved");
//     }

//     else{
//         throw new Error("The value is low")
//     }
    
// }



// function exampleFunction() {
//     try {
//         console.log("In try block: Performing an operation...");
//         // Simulate an error
//         throw new Error("An error occurred!");
//     } catch (error) {
//         console.log("In catch block: Caught the error:", error.message);
//         // Rethrow the error
//         throw error;
//     }
// }

// try {
//     exampleFunction();
// } catch (error) {
//     console.log("In outer catch block: Rethrown error caught:", error.message);
// }