// const person = {
//     name:"Vashkar",
//     greet(){
//         console.log("My Name Is a" + this.name);
//     } 
// }
// person.greet();

// Non-Strict Mode and Strict Mode

// function show(){
//     console.log(this);
// }
// show();

const person= {
    name:"Vashkar",
    greet: ()=>{
        console.log("My name is " + this.name);
    }
}
person.greet();