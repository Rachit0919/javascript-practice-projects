class User{
    constructor(email, password){
        this.email = email;
        this.password = password
    }

    get email(){
        return this.email;
    }

    set email(value){
        this._email = value;
    }
}


const rachit = new User('rachit@rj.com', "klmo" );
rachit.email = "rachit@gmai.ai"
console.log(rachit._email);