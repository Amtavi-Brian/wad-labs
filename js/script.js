//this is a commet
/** 
 * This ia also a comment (muilti-line comment**/
//re-assignement, redeclaration,
//scope, must be initiated
// let, const and var (declaring varible in JS)

var student = "Brian";
student = "John";/// re-assigneed 

//printing out the value of student on the console

console.log("var: ", student);

let course = "HTML";
course = "Javascript"; //re-assigned (?) 
console.log("let: ", course);

//const university = "Strathmore Univerisity";
//university = "USIU";
//console.log("const: ",university);

//Re-declaration
var student = "Onyango";
console.log("var: ", student);

//let course = "Rust Programming";
console.log("let: ", course);

//const university = "UON";
//console.log("const: ",university);

//block - in between curly braces
if (true) {

   var age = 20;
   let grade = "A";
   const subject = "Communiity";
   console.log('.......Inside the block.....');
   console.log("var: ", age);
   console.log("let: ", grade);
   console.log("const: ", subject);
}

console.log('.......Outside the block.....');
console.log("var: ", age);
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
function calculateArea(width, height) {
   let area = 0;
   // someone has provided a width and heights
   if (width == null && height == null) {
      console.log("You must provide both width and height");
      //return;
   } else if (height == null) {
      console.log("You must provide the height");
      // return;

   } else if (width == null) {
      console.log("You must provide the width");
      // return;
   } else {
      area = width * height;
      // return area;
   }
   return area;


   console.log("Function calculateArea");
}
//2. function expression
const calculateAreaOfCircle = function (radius) {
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

let area2 = calculateArea(8);
console.log("The area is: ", area2);

let area3 = calculateArea(8, 5);
console.log("The area is: ", area3);
// Javascript Arrays
// ordered 
// zero-index
// 10 - index 0 , 25 - index 1,.......
const scores = [10, 25, 7, 42, 18];
scores[0];
console.log(scores[0]);// 10
console.log(scores[3]);// 42
console.log(scores[4]); // 18
console.log(scores[1]);// 25
console.log(scores[2]);// 7
// 1 dimension array
let governors = [
   "Johnson Sakaja",
   "Cecily Mbarirre",
   "Ann Waiguru",
   "Anyang Nyongo",

];
console.log(governors[0]); // JS
console.log(governors[3]); //AN
// con - d arrays
// (2d)

let senators = [
   [1, "Mohamed Faki", "ODM"],

   [2, "Issa Juma", "ODM"],
   [3, "Steward Madzayo", "ODM"],
]
console.log(senators[1][1]); // Issa Juma
console.log(senators[1][2]); // ODM
// print out steward Madzayo
console.log(senators[2][1]); // Steward Madzayo
let sample_3d = [
   ["One",
      ["Two"]
   ],
   ["Three",
      ["Four"]
   ]
];
console.log(sample_3d[0][1][0]); // Three
console.log(sample_3d[1][1][0]); // Four


// size or length of an array 
// Kenya has b governors
console.log("Kenya has ", governors.length, " governors");

//Kenya has C senator
console.log("Kenya has ", senators.length, " senators");

// map
let double_scores = scores.map(score => score * 2);
console.log("Double scores: ", double_scores);

//filter (get scores above 30)
let score_above_30 = scores.filter(score => score > 30);
console.log(score_above_30);

//loop
governors.forEach(function (governor) {
   // 
   console.log(governor);
});
senators.forEach(function (senator_array) {
   console.log(senator_array[1]); // print out the name of the senator

});


//@TODO : OBject
let studentObject = {
   name: "Fidel OMondi",

   " admissionnumber": 1,
   course: "BBIT",
   group: "2B",
   gender: "male",
   fees_paid: true,
   unit: "Web application DEvelopments",
   attendance: 20,
   updateattendance: function () {
      this.attendance = this.attendance + 1;
      // this.attendance +=1
   },
   clubs: [
      'sung', 'drama', 'aisec', 'mental health club'

   ]
}
// access
console.log(studentObject.name);//  the dot notation
console.log(studentObject["admission number"]); // square brackets
console.log(studentObject["unit"]);
//Error -> student.admission number <- Error
console.log(studentObject);

studentObject.updateattendance();
console.log(studentObject.attendance);

// loop

// keys of the object
let studentObjectKeys = Object.keys(studentObject);



// values of an object
let studentObjectValues = Object.values(studentObject);


// keys and values of an object
let studentObjectKV = Object.entries(studentObject);

console.log(studentObjectKeys); // an array of the keys
console.log(studentObjectValues); // an array of the values
console.log(studentObjectKV); // an array of the keys and values

studentObjectKeys.forEach(function (keys) {
   console.log(keys);// name
   console.log(keys); // admmision number 2nd run
   console.log(keys); // course 3rd run
});
studentObjectValues.forEach(function (values) {
   console.log(values);// Fidel OMondi
   console.log(values);// 1
   console.log(values);// BBIT
});
studentObjectKV.forEach(function (entries) {
   console.log(entries[0], ":", entries[1]); // name : Fidel OMondi
   console.log(entries[0], ":", entries[1]); // admission number : 1
   console.log(entries[0], ":", entries[1]); // course : BBIT
});

//Document Object Model
console.log(document);
console.log(typeof(document));

// Accesing elements from our page
// vintage methodds
let heading = document.getElementById("mainheading");
let form_row =  document.getElementsByClassName("form-row");

// modern methods
let interactive_lab_section = document.querySelector("#interactive-lab");
let form_row_v2 = document.querySelector(".form-row");
let interactive_lab_paragraph = document.querySelector('#interactive-lab p ');

//querySelectorAll - return all matching
let section = document.querySelectorAll("section");

console.log("=========DOM Access things from the page=========");
console.log(heading);
console.log(form_row);
console.log(interactive_lab_section);
console.log(form_row_v2);
console.log(interactive_lab_paragraph);
console.log(interactive_lab_paragraph.textContent);
console.log(section);