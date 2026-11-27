const User = {
    _email: 'r@gmai.com',
    _password: "klmo",

    get email(){
        return this._email;
    },

    set email(value){
        this._email = value;
    }
}