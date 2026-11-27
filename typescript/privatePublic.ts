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
class User{
    
    
    readonly city: string = "Delhi"  
    constructor(
        public email: string,
        name: string,
        // private userId: string
    ){
       
    }
}

const rachit = new User("rachit@rj.com","rachit")

export{}