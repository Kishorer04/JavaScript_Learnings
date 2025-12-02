class Employee{
    constructor(eid,ename){
        this.id=eid;
        this.name=ename;
    }
}

// Employee.sal=50000;
Employee.prototype.sal=50000; //prototype used here // Added variable to the class using prototype

let emp1obj = new Employee(101,"David");
console.log(emp1obj.id, emp1obj.name, emp1obj.sal);

let emp2obj = new Employee(102,"Smith");
console.log(emp2obj.id, emp2obj.name, emp2obj.sal);