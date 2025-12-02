let person=       // person is the object
{
firstname:"John",  // firstname is Property and "John" is value of the property
lastname: "Kenedy",
age:50,
weight:60
}

//Accessing Object Properties
console.log(person["firstname"])  // John
console.log(person.age) //50

// Add new property to the existing object
person["height"]=5.5;  // or person.height=5.5
console.log(person.height); //5.5

// Update existing property
person["weight"]=70  //or person.weight=70
console.log(person["weight"]); //70

//Remove the property from the object
delete person["age"];
console.log(person["age"]); //undefined

console.log("#############################")

// for/in loop ---> used to iterate the properties in the object
for(let x in person)
{
    // console.log(x);  // Prints only property name
    // console.log(person[x]);  //Prints only value of the property
    console.log(x+"  "+person[x]);
}

// Basically Javascript object is an entity which contains properties, values and methods