// const User = {
//     name: "Rachit",
//     email: "rachit@joshi.com",
//     isActive: true
// }
var myUser = {
    _id: "12345",
    name: "rachit",
    email: "rachit@r.com",
    isActive: true
};
myUser.email = "rachit@joshi.com";
myUser._id = "456789"; ///throwing error because it is only readonly property
