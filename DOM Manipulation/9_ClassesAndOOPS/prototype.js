let myName = "Rachit   "
let myName2 = "Ansh   Sisodia   "
let myName3 = "Rachit  J   osh    i "

String .prototype.trueLength = function(){
    
    console.log(this.trim().length);
    
}

console.log(myName.length);
console.log(myName.trueLength());