"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
// class User{
//     email: string
//     name: string
//     // readonly city: string = "Delhi"   // with readonly we have access of city(user.city) but we can't set or modify it
//     private readonly city: string = "Delhi"   // with private niether we have access of city(user.city) nor we can set or modify it
//     constructor(email: string, name: string){
//         this.email = email;
//         this.name = name;
//     }
// }
var User = /** @class */ (function () {
    function User(email, name) {
        this.email = email;
        this.city = "Delhi";
    }
    return User;
}());
var rachit = new User("rachit@rj.com", "rachit");
