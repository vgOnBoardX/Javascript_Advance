class Animal{
    constructor(name){
        this.name = name;
    }
    speak(){
        console.log(`${this.name} is a good dog.`);
    }
}
class Dog extends Animal{
    constructor(name, breed){
        super(name);
        this.breed = breed;
    }
    speak(){
        console.log(`${this.name} Barks. Breed: ${this.breed}`)
    }
}
const animal = new Animal("buddy");
animal.speak()
const dog = new Dog("Buddy", "Golden Retriever");
dog.speak();
