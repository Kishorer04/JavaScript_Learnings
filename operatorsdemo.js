let x=10,y=20;

// Arithmetic operators  + - * / % ** ++ --
console.log(x+y); //30
console.log(y-x);
console.log(x*y);
console.log(y%x); //0
console.log(y/x); //2
console.log(5**2); //25

//x=x+1;
//x++; //post increment 
++x; //pre-increment
console.log(x); //11

y=20;
//y=y-1;
y--; // post decrement
--y; // pre decrement
console.log(y); //18

//Assignment operators

x=100;
y=50;
console.log(x); //100
x+=y;   //x=x+y;
console.log(x); //150

console.log(x-=y);  //x=x-y
console.log(x*=y);  //x=x*y
console.log(x/=y);  //x=x/y
console.log(x%=y);  //x=x%y

// Relational/Comparison opertors
// Always return a boolean value true/false
// < > <= >= !=
x=10;
y=20;

console.log(x>y);
console.log(x<y);
console.log(x>=y);
console.log(x<=y);

console.log(x==y);
console.log(x!=y);

// Ternary Operator  ?
console.log(x<y?x:y);
console.log(y>x?y:x);

// Logical Operators   && || !

let a =true;
let b= false;

console.log(a&&b);
console.log(a||b);
console.log(!a);
