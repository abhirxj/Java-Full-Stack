// let myname = "abhiraj   ";
// let lastname ="chouhan    ";

// console.log(myname.trueLength());
// console.log(lastname.trueLength());

let myHeroes = ["thor","spiderman"];

let heroPower = {
    thor: "hammer",
    spiderman: "sling",

    getSpiderPower: function(){
        console.log(`spidy power is ${this.spiderman}`);
    }
}

Object.prototype.abhiraj = function(){
    console.log("Abhiraj is present in all objects");
}

// heroPower.abhiraj();
// myHeroes.abhiraj();


//Prototyoe inheritance
//modern way

// Object.setPrototypeOf(TeachingSipport, Teacher);

let newUsername = "ChaiPagluu       ";

String.prototype.trueLength = function(){
    console.log(`${this}`);
    console.log(`Length: ${this.trim().length}`);
}
newUsername.trueLength();
"Abhiraj Singh".trueLength();