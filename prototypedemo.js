function student(){
    this.name="john"
    this.gender="male"
}

stu1=new student();  // function is considered as object in JS. So we can create an object reference variable for function

stu1.age=34;  // or student.age=34;
student.mobile=944
console.log(stu1.name,stu1.gender,stu1.age,student.mobile)

stu2=new student();
console.log(stu2.name,stu2.gender,stu2.age,student.mobile)

student.prototype.age=50;  //prototype used here // Added variable to the function using prototype
console.log(stu1.name,stu1.gender,stu1.age,student.mobile)
console.log(stu2.name,stu2.gender,stu2.age,student.mobile)
