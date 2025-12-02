//Ways to create array

//1 
let cars=["volvo","BMW"]

//2  
// let cars = new Array("volvo","BMW")

console.log(cars)
console.log(cars[1])  //accessing element

cars[0]="Hundai";
console.log(cars)

let myarray=[100,"Welcom",10.5,true];
console.log(myarray);

// We can have objects in an Array
let person1={
    name:"John",
    age:30
}

let person2={
    name:"David",
    age:40
}


let myarray1=[person1,person2];
console.log(myarray1)
console.log(myarray1[0])

let fruits=["apple","banana","orange"]
console.log(fruits.length); //3

//Looping elements from array using normal for loop
for(let i=0;i<fruits.length;i++)
{
console.log(fruits[i]);
}

// Looping elements from array using for/of loop
// This loop is specially designed for arrays
for(ele of fruits)
{
    console.log(ele);
}

console.log(typeof(fruits)) //object

console.log(Array.isArray(fruits)) //true

