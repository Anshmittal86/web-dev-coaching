// Rule 1
// total = 100; // ReferenceError: total is not defined
// console.log(total);

// Rule 2
// function sayHello() {
// 	console.log(this);
// }
// sayHello();

// Rule 3
// const obj = {};
// Object.defineProperty(obj, 'x', { value: 10, writable: false });
// obj.x = 12;
// console.log(obj);

// Rule 4
// delete Object.prototype;

// Rule 5
// function addTwoNumber(a, a) {
// 	return a + a;
// }

// console.log(addTwoNumber(2, 2));

// Rule 6
// with statement is not allowed

// Rule 7
// console.log(0o10);

// Rule 8
// we can't use reserved word as a variable names

// Rule 9
// eval aur arguments

// console.log(this); // this ---> window (strict undefined)

// function show() {
// 	console.log(this);
// }
// show();

const student = {
	name: 'Aarav',
	greet() {
		console.log('Hello ' + this.name);
	}
};

// student.greet();

// const fn = student.greet;
// fn();

// const teacher = {
// 	name: 'Mr. Suresh',
// 	subjects: ['maths', 'english'],
// 	list() {
// 		this.subjects.forEach((s) => {
// 			console.log(this.name + ' teaches ' + s);
// 		});
// 	}
// };

// teacher.list();

function Student(name, rollNo) {
	this.name = name;
	this.rollNo = rollNo;
}

// Student.prototype.introduce = function () {
// 	return `I am ${this.name}, Roll No ${this.rollNo}`;
// };

const s1 = Student('Rohan', 101);
console.log(s1);
// const s2 = Student('Rohani', 102);
// console.log(s1.introduce());
// console.log(s2.introduce());
