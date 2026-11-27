var User = /** @class */ (function () {
    function User(email, name) {
        this.email = email;
        this._courseCount = 1;
        this.city = "Delhi";
    }
    User.prototype.deleteToken = function () {
        console.log("Token deleted");
    };
    Object.defineProperty(User.prototype, "appleEmail", {
        get: function () {
            return "apple Id is".concat(this.email);
        },
        enumerable: false,
        configurable: true
    });
    Object.defineProperty(User.prototype, "courseCount", {
        get: function () {
            return this._courseCount;
        },
        set: function (courseNum) {
            if (courseNum <= 1)
                throw new Error("Course count should be more than 1");
            this._courseCount = courseNum;
        },
        enumerable: false,
        configurable: true
    });
    return User;
}());
var rachit = new User("rachit@rj.com", "rachit");
// rachit.deleteToken()
