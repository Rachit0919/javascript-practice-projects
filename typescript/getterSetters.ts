class User{
    
    private _courseCount = 1
    readonly city: string = "Delhi"  
    constructor(
        public email: string,
        name: string,
        // private userId: string
    ){}
    private deleteToken(){
        console.log("Token deleted");
    }

    get appleEmail(): string{
        return `apple Id is${this.email}`
    }
    get courseCount():number{
        return this._courseCount

    }
    set courseCount(courseNum){
        if(courseNum <=1) throw new Error("Course count should be more than 1")
        this._courseCount = courseNum;
    }
}

const rachit = new User("rachit@rj.com","rachit")
// rachit.deleteToken()
