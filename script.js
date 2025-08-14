// 1.
var name = "Mark Velasco";
console.log(name);

// 2.
let age = "20";
console.log(age);
// 3.
const PI = 3.1416;
// PI = 3.14; //gi comment nako sir para di mag error
console.log(PI);

// 4.
let isStudent = Number(age) < 25;
console.log(isStudent);

// 5.
let person = {
    firstName: "Mark",
    lastName: "Velasco",
    address: {
        barangay: "Cabantian",
        city: "Davao City",
        province: "Davao Del Sur"
    }
};
console.log(person.firstName + " " + person.lastName);
console.log(person.address.barangay + " ,"+ person.address.city + ", " + person.address.province);

// 6.

let colors = ["red", "blue", "green", "yellow", "blue"];