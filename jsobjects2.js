// Functions written inside an object is called as Methods
// Functions written outside the oject is called as Functions

let employee=  // employee is the object
{
empname:"Scott",
empid:1023,
job:"Engineer",
basicsal:50000,

bonus: function calbonus()  // name of the function (calbonus) is optional
                            // This is creation of a method as value for a property inside an object
{
    return ((this.basicsal * 10)/100)
}

}

console.log(employee["empname"]) // Scott
console.log(employee.bonus());  // 5000
                                // Whenever we want to invoke a method from an object use parantheses "()" for the 
                                // property (in this case the property is bonus)

