console.log("JavaScript is running");
var name="John";
var age=18;
console.log("Hello my name is ",name,"and my age is", age);

// Data Types and Type Coercion
var a = 10;
var b = 25;
var sum = a + b;
var sub = b - a;
console.log("The sum of a and b is: ", sum);
console.log("The difference of b and a is: ", sub);

// Conditional Statements
if (age > 18) {
    console.log("You are an adult.");
}else if (age === 18) {
    console.log("You are just an adult.");
} 
else {
    console.log("You are a minor.");
}
var marks = 95;
if (marks >= 90) {
    console.log("1 Grade");
} else if (marks >= 80) {
    console.log("2 Grade");
} else if (marks >= 60) {
    console.log("3 Grade");
} else if (marks >= 35) {
    console.log("4 Grade");
} else {
    console.log("FAILED");
}

// Arrays
let numarray = [10, 20, 30, 40, 50, 73, 33, -15, 0, -22];
console.log(numarray[3]);
numarray[4] = 0;
console.log(numarray);
numarray.push(60);
console.log(numarray);
numarray.pop();
console.log(numarray);
for (let i = 0; i < numarray.length; i++) {
    console.log("Element at index", i, "is", numarray[i]);
}

// Numbers greater than 20
let result = []
for (let i = 0; i < numarray.length; i++) {
    if (numarray[i] > 20) {
        result.push(numarray[i]);
    }
}
console.log(result);

// Odd and Even numbers
let evens = [];
let odds = [];
let negatives = [];

for (let i = 0; i < numarray.length; i++) {
    let value = numarray[i];

    if (value < 0) {
        negatives.push(value);     // store negative numbers
    } 
    else if (value % 2 === 0) {
        evens.push(value);         // even
    } 
    else {
        odds.push(value);          // odd
    }
}

// push
console.log("Even numbers:", evens);
console.log("Odd numbers:", odds);
console.log("Negative numbers:", negatives);

let studentObj = {
    name: "Aryan",
    age: 21,
    hobbies: ["Riding", "music" , "gaming", "cricket", "traveling"],
    address: {
        city: "Kalyan",
        state: "Maharashtra",
    },
    "full name": "Aryan"
}

let studentName = studentObj.name;
console.log("studentName", studentName);
studentObj.age = 27;
studentObj.marks = 81;
studentObj.hobbies.push("reels");
studentObj.hobbies.push("coding");
studentObj.address.pincode = 441904;
studentObj.address.street = "MG Road";  
console.log(studentObj);
console.log(studentObj["full name"]);

//
let studentData = [
    {name: "Aryan", age: 21, gender: "male"},
    {name: "John", age: 19 , gender: "male"},
    {name: "Jaya", age: 25 , gender: "female"},
    {name: "Jay", age: 18 , gender: "male"},
];

let adult = [];
for (let i = 0; i < studentData.length; i++) {
    if (studentData[i].age > 18) {
        adult.push(studentData[i].name);
    }
}
console.log(adult);

//

