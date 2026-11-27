// static prop is Static Properties


class User{
    constructor(username){
        this.username = username

    }

    logMe(){
        console.log(`Username is: ${this.username}`);
    }

    static createId(){
        return `123`
    }
}

const rachit = new User("Rachit")
// console.log(rachit.createId());


class Teacher extends User{
    constructor(username, email){
        super(username);
        this.email = email;
    }
}

const iphone = new Teacher("iphone", "iphone@apple.com");
iphone.logMe();
// console.log(iphone.createId());