    // console.log("one");
    // console.log("two");
    // console.log("three");

// setTimeout(function() {
//     console.log("Hello after 5 second");
// }, 5000);

// console.log("four");
// console.log("five");

// setTimeout(function() {
//     console.log("Hello after 3 second");
// }, 3000);

// setTimeout(() => {
//     console.log("Hello after 3 second");
// }, 3000);

// function welcome() {
//     console.log("Hello after 3 second");
// }
// setTimeout(welcome, 3000);

function hello(name) {
    console.log("Hello " + name);
}
setTimeout(hello, 2000, "Himanshu");

function greet(firstname, lastname) {
    console.log("Hello " + firstname + " " + lastname);
}
setTimeout(greet, 3000, "Himanshu", "shishodia");