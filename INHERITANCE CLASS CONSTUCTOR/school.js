class Person{
    constructor(name,age){
        this.name = name;
        this.age = age;
    }
    introduce(){
        console.log(`Hi, I am ${this.name}, ${this.age} years old`);
    }
}

class Student extends Person {
    constructor(name, age, grade) {
        super(name,age);
        this.grade = grade;
    }

    introduce() {
        console.log(`Hi, I am ${this.name}, a student in grade ${this.grade}`);

    }
}

class Teacher extends Person {
    constructor(name, age, subject){
        super(name, age);
        this.subject = subject;
    }

    introduce(){
        console.log(`Hello I am ${this.name},age ${this.age} and I teach ${this.subject}.`);
    }
}

const student = new Student("Vashkar", 14, 9);
const teacher = new Teacher("My.Smith", 49, "Mathematics");

student.introduce();
teacher.introduce();