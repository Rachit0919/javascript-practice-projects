"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
var score = 33;
score = 44;
score = "55";
var rachit = {
    name: "rachit", id: 334
};
rachit = { username: "rj", id: 334 };
// function getDbId(id: number | string){   // | is union, it is used when we are not sure if only a single data type will return
//     console.log(`DB id is: ${id}`);
// }
getDbId(3);
getDbId("3");
function getDbId(id) {
    if (typeof id === "string") {
        id.toLowerCase();
    }
    else
        id + 2;
}
var data = [1, 2, 3];
var data2 = ['1', '2', '3'];
var data3 = ['1', '2', '3']; // all elements of the array should be either number or string, mixing of elements of different data types is not allowed in this case
var data4 = ['1', '2', '3']; // it is not necessary that  all elements of the array should be either number or string, mixing of elements of different data types is allowed in this case
var pi;
