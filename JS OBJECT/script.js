// const user = {
//     name:"Vashkar",
//     greet(){
//         console.log(`Hello ${this.name}`)
//     }
// }
// user.greet()



// function Person(name, age){
//     this.name = name;
//     this.age = age;
// }
// const p2 = new Person("Amal", 20)
// console.log(p2);

// const p3 = new Person("Vashkar", 21)
// console.log(p3);

// const p4 = new Person("Shreya", 22)
// console.log(p4);


class Mobile {
    
        constructor(brand, price){
            this.brand = brand;
            this.price = price;
        }
}
const phone1 = new Mobile("Samsung", 25000);
console.log(phone1)
console.log(phone1.brand)
console.log(phone1.price)

const phone2 = new Mobile("Apple", 75000);
console.log(phone2)
console.log(phone2.brand)
console.log(phone2.price)

document.getElementById("output").innerText = phone1.brand