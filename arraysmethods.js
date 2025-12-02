let fruits = ["apple","banana","orange"]

//toString() and join()
console.log(fruits.toString())
console.log(fruits.join("*"))

//pop()  // removes the last element and also returns the removed element
console.log(fruits.pop())
console.log(fruits)

//push()  // adds the element to the end of the array and also returns the lenght of the array
console.log(fruits.push("Kiwi"));
console.log(fruits)

//shift() //removes the first array element and returns the value. And also shifts all other elements to the lower index
console.log(fruits.shift())
console.log(fruits)

//unshift() // adds new element in the beginning of an array and returns the length of the array. And the rest of the elements will be moved to the higher index
console.log(fruits.unshift("Lemon"))
console.log(fruits)

//Deleting elements from an array
delete fruits[2] // This wont delete the element permanently, the space is still left. It will say "<1 empty item>". The value is removed but the location and memory for that element is still left
console.log(fruits)

//concat  // Joining/Merging 2 or more arrays
let arr1=[10,20];
let arr2=["A","B","C"]

console.log(arr1.concat(arr2));

let arr3=["x","y","z"];
console.log(arr1.concat(arr2,arr3))

//slice()  
fruits = ["apple","banana","orange","papaya","grapes"] 
console.log(fruits.slice(1)) //Will return the rest of the elements from the specified index by creating a new array
console.log(fruits.slice(2))

//sort() // This method sorts the elements in the array
fruits = ["apple","banana","orange","papaya","grapes"] 
console.log(fruits.sort());

let nums=[100,500,800,300]
console.log(nums.sort())

//reverse() // This method reverses the existing original array. It doesn't create any new array
fruits = ["apple","banana","orange","papaya","grapes"] 
console.log("Original array elements: "+fruits);
fruits.reverse()
console.log("After reversing array elements are: "+fruits)

console.log(fruits)
