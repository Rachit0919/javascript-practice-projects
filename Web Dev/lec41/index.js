// console.log("Rachit");

//arithmetic operator

// let a =10, b = 156;
// console.log(a%b);


// let a = "10" , b = 10;
// console.log(a == b);
// console.log(a === b);

// let age = 10, age1 = 19;
// (age >= 18)? console.log("You can vote"): console.log("You cannot vote");
// (age1 >= 18)? console.log("You can vote"): console.log("You cannot vote");



// let age = 19;
// if(age > 18){
//     console.log("Eligible to vote");
// }
// else if(age == 18){
//     console.log("First vote?");
// }
// else{
//     console.log("Not eligible to vote");
// }




// Type conversions

// implicit
// console.log((3 + "2"),"-" ,typeof(3 + "2"));
// console.log((true + "2"), "-", typeof(3 + "2"));
// console.log(("3" + null), "-", typeof(3 + "2"));


// explicit type conversions


// let result = "5";
// // convert it into data type number
// result = Number(5);
// console.log(typeof(result));

// result = String(5);
// console.log(typeof(result));

// result = Boolean(5);
// console.log(result,typeof(result))



//JS implicit conversion to Number

// let result;

// result = "4" - "2";
// console.log(result, typeof(result));
// result = 4 - "2";
// console.log(result, typeof(result));
// result = "4" * "2";
// console.log(result, typeof(result));
// result = "4" * 2;
// console.log(result, typeof(result));




// Switch statement

let trafficLight = "green";
let message = "";

switch(trafficLight){

    case "red":
        message = "Stop Right Now!";
        break;
    case "yellow":
        message = "Ready for moving?";
        break;
    case "green":
        message = "Get lost";
        break;
    
    default:
        message = "Traffic light is damaged";
}

console.log(message);