//this is a commet
/** 
 * This ia also a comment (muilti-line comment**/
//re-assignement, redeclaration,
//scope, must be initiated
// let, const and var (declaring varible in JS)

var student = "Brian";
student = "John";/// re-assigneed 

//printing out the value of student on the console

console.log("var: ",student);

let course = "HTML";
course = "Javascript"; //re-assigned (?) 
console.log("let: ",course);

//const university = "Strathmore Univerisity";
//university = "USIU";
//console.log("const: ",university);

//Re-declaration
var student = "Onyango";
console.log("var: ",student);

//let course = "Rust Programming";
console.log("let: ",course);

//const university = "UON";
console.log("const: ",university);

//block - in between curly braces
if(true){

    var age = 20;
    let grade = "A";
    const subject = "Communiity";
    console.log('.......Inside the block.....');
    console.log("var: ",age);
    console.log("let: ",grade);
    console.log("const: ",subject); 
}

 console.log('.......Outside the block.....');
    console.log("var: ",age);
 //   console.log("let: ",grade);
 //   console.log("const: ",subject); 