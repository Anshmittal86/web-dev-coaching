// Type Annotation
let name = 'Aman';
let age = 12;
let isStudent = true;
let big = 100n;
let id = Symbol('id');
// Type inference
let city = 'delhi';
// city = 12; // Error
const pi = 3.14;
let score; // good
// let score; // bad goes to any
function add(a, b) {
    return a + b;
}
// any - no safety
let a = 10;
a = 'hi';
// a.foo.bar();
// unknown - must check first
let u = 'hello';
if (typeof u === 'number') {
    u.toFixed(2);
}
else if (typeof u === 'string') {
    u.toUpperCase();
}
// void
function logMsg(msg) {
    console.log(msg);
}
// never
function fail(msg) {
    throw new Error(msg);
}
// null and undefined
let x = null; // Error
let y = null;
// Array and Tuples
// Array
let marks = [80, 90, 75];
let names = ['Asha', 'Ravi']; // generic syntax, same meaning
marks.push(50);
// marks.push("A") Error
let mixed = [1, 'two', 3];
const days = ['Mon', 'Tue'];
// days.push("Wed")
// tuples
let student = ['Riya', 20];
// student = [20, "Riya"]
let point = [1, 2]; // optional 3rd element
// Named tuple
let user = ['Aman', 21];
function getMinMax(nums) {
    return [Math.min(...nums), Math.max(...nums)];
}
const [min, max] = getMinMax([4, 5, 6, 7, 2, 3, 9]);
console.log(min, max);
export {};
//# sourceMappingURL=index.js.map