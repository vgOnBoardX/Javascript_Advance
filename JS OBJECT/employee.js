class Employee{
    constructor(name, age, salary){
        this.name = name;
        this.age = age;
        this.salary = salary;
    }
}
const emp1 = new Employee("Vashkar", 20, 200000);
document.getElementById("card1").innerHTML = `
<h2>Employee Name: ${emp1.name}</h2>
<h3>Employee Age: ${emp1.age}</h3>
<h3>Employee Salary: ${emp1.salary}</h3>
`

const emp2 = new Employee("Amal", 21, 300000);
document.getElementById("card2").innerHTML = `
<h2>Employee Name: ${emp2.name}</h2>
<h3>Employee Age: ${emp2.age}</h3>
<h3>Employee Salary: ${emp2.salary}</h3>
`