class Exam{
    constructor(name, age, marks){
        this.name = name;
        this.age = age;
        this.marks = marks;
    }
    result(){
        return this.marks>=40? "Pass":"Fail"
    }
}
const st1 = new Exam("Vashkar", 20, 60)
document.getElementById("card").innerHTML = `
<h2>Name: ${st1.name}</h2>
<h2>Age: ${st1.age} years old</h2>
<h2>Marks: ${st1.marks}%</h2>
<h3>Status: ${st1.result()}</h3>
`
