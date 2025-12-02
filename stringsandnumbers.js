// String and Number are pre-defined Objects in javascript

let s= "welcome";
//let s = new String();

//charAt()
console.log(s.charAt(2))

//concat()
console.log(s.concat(" to javascript programming"));
console.log(s.concat(" to javascript ").concat("programming"));

//replace()
s="welcome to javascript"
console.log(s.replace("javascript","java")) 

//substring()
console.log(s.substring(0,3)); //wel
console.log(s.substring(3,7)); //come

//toLowerCase() and toUpperCase()
s="wELcoMe"
console.log(s.toUpperCase())
console.log(s.toLowerCase())

//split()
s="welcome to javascript"
let arr = s.split(" ")
for(i of arr)
    console.log(i)

//trim()
s="  welcome  "
console.log(s)
console.log(s.trim())

/////////////////////////////
//Numbers

//let x= 100;
//let x= new Number(100);

let x=102; // Integer value but still it is a Number
let y=102.7// Decimal value but still it is a Number
let z=10e2 // 10 * 10 to the power of 2. Exponential value but still it is a Number
console.log(typeof(z));
console.log(x,y,z)

//isInteger()
x=10;
y=1.8
z="x"
console.log(Number.isInteger(x))
console.log(Number.isInteger(y))
console.log(Number.isInteger(z))

//parseInt() - converts string to number
s="1234";
console.log(typeof(s)) //string
console.log(typeof(Number.parseInt(s))) //number

//paresFloat() - converts string to number
s="102.56"
console.log(typeof(s)) //string
console.log(typeof(Number.parseFloat(s))) //number

//toString()
let n = 1234;
console.log(typeof(n)) //number
console.log(typeof(Number.toString(n))) //string

n = 123.94;
console.log(typeof(n)) //number
console.log(typeof(Number.toString(n)))  //string

