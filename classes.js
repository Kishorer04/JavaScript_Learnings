class Student
{

    constructor(id,name,grade){
         this.sid=id
         this.sname=name
         this.grade=grade
    }
    // setDetails(sid, name, grade){
    //     this.sid=sid;
    //     this.sname=name
    //     this.grade = grade
    // }

    display()
    {
        console.log(this.sid,this.sname,this.grade)
    }

}

let stu = new Student(101,"John","A"); //Object creation 
// stu.setDetails(101,"John","A");
stu.display();

let stu1 = new Student(102,"Smith","B")
stu1.display();

let stu2 = new Student(103,"David","C") 
stu2.display();

let stu3 = new Student(104,"Mary","D")
stu3.display();