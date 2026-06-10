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
//console.log("const: ",university);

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

 /** functions **/
 //no types (loosly typed)
 //sinle responsibility 
 
// 1. DEfine a function
/**
 * A function that calculates the area of a rectangle
 * @param {*} width 
 * @param {*} height 
 * @returns number
 */
 function calculateArea(width, height){
    let area = 0;
    // someone has provided a width and heights
    if(width == null && height == null){
        console.log("You must provide both width and height");
        //return;
    }else if (height == null){
        console.log("You must provide the height");
       // return;

    }else if(width == null){
        console.log("You must provide the width");
       // return;
    }else{
        area = width * height;
       // return area;
    }
    return area;


    console.log("Function calculateArea");
 }
 //2. function expression
 const calculateAreaOfCircle = function(radius){
    return Math.PI * radius * radius;
 }
console.log("The circle with radius 7.6 has an area of: ", calculateAreaOfCircle(7.6));

//3. Arrow Functions
const calculateAreaOfTriangle = (base, height) => {
    return 0.5 * base * height;
}
console.log("TThe triangle with a base of 7 and height of 15 has an area of: ", calculateAreaOfTriangle(7, 15));
// call it 

 let area1 = calculateArea();
    console.log("The area is: ", area1);
 calculateArea();

 let area2 =calculateArea(8);
    console.log("The area is: ", area2);

let area3 = calculateArea(8, 5);
    console.log("The area is: ", area3);