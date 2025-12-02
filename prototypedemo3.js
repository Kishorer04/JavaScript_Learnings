class Employee{

    constructor(id,name){
        this.eid=id
        this.ename=name
    }
}

Employee.prototype.sal=50000 // prototype used here // Added variable to the class using prototype

Employee.prototype.display=function()  // prototype used here  // Added Function to the class using prototype //'display' is the function name
                                {
                                 console.log(this.eid,this.ename,this.sal)
                                }

let emp1obj=new Employee(101,"David")
emp1obj.display();

let emp2obj = new Employee(102,"John")
emp2obj.display();