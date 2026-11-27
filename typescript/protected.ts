class User{
    
    protected _courseCount = 1   // it can be used inside the same class as private but also in children class(inhereted class)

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


class SubUser extends User{
    isFamily: boolean = true 
    changeCourseCount(){
        this._courseCount = 4
    }
}

const rachit = new User("rachit@rj.com","rachit")

















export{}