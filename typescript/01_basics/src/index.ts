// Type Annotation

let name: string = 'Aman';
let age: number = 12;
let isStudent: boolean = true;
let big: bigint = 100n;
let id: symbol = Symbol('id');

// Type inference
let city = 'delhi';

// city = 12; // Error

const pi = 3.14;

let score: any; // good
// let score; // bad goes to any

function add(a: number, b: number): number {
	return a + b;
}

// any - no safety
let a: any = 10;
a = 'hi';
// a.foo.bar();

// unknown - must check first
let u: unknown = 'hello';

if (typeof u === 'number') {
	u.toFixed(2);
} else if (typeof u === 'string') {
	u.toUpperCase();
}

// void
function logMsg(msg: string): void {
	console.log(msg);
}

// never
function fail(msg: string): never {
	throw new Error(msg);
}

// null and undefined
let x: string | number | null = null; // Error
let y: string | null = null;

// Array and Tuples

// Array
let marks: number[] = [80, 90, 75];
let names: Array<string> = ['Asha', 'Ravi']; // generic syntax, same meaning

marks.push(50);
// marks.push("A") Error

let mixed: (string | number | undefined)[] = [1, 'two', 3];

const days: readonly string[] = ['Mon', 'Tue'];
// days.push("Wed")

// tuples
let student: [string, number] = ['Riya', 20];
// student = [20, "Riya"]

let point: [number, number, number?] = [1, 2]; // optional 3rd element

// Named tuple
let user: [name: string, age: number] = ['Aman', 21];

function getMinMax(nums: number[]): [min: number, max: number] {
	return [Math.min(...nums), Math.max(...nums)];
}

const [min, max] = getMinMax([4, 5, 6, 7, 2, 3, 9]);
console.log(min, max);

// Objects and Type Aliases

// Object Type
let studentTwo: { name: string; age: number } = {
	name: 'Riya',
	age: 20
};

student.age = 'twenty'; // Error
student.city = 'Pune'; // Error: property does not exist

// Type Alias

type Student = {
	name: string;
	age: number;
};

let studentThree: Student = {
	name: 'Riya',
	age: 20
};

type ID = string | number;

// Optional (?) and read only properties
type User = {
	readonly id: number;
	name: string;
	email?: string;
};

const newUser: User = { id: 1, name: 'Aman' };
// newUser.id = 2

// Index Signature

type Marks = {
	[subject: string]: number;
};

const m: Marks = { maths: 90, science: 85 };

// Nested Objects
type Address = { city: string; pin: number };
type Person = { name: string; address: Address };

// Functions

// Parameter and return types

function greet(name: string): string {
	return 'Hello ' + name;
}

const square = (n: number): number => n * n; // arrow function

// Optional, default and rest parameters

// Optional
function intro(name: string, age?: number): string {
	return age ? `${name} is ${age}` : name;
}

intro('Riya');
intro('Riya', 20);

// Default Value
function power(base: number, exp = 2): number {
	return base ** exp;
}

// Rest Parameters
function sum(...nums: number[]): number {
	return nums.reduce((prev, current) => prev + current, 0);
}

sum(1, 2, 3, 4);

// Object parameter
function printUser(user: { name: string; age: number }): void {
	console.log(user.name, user.age);
}

// Function type
type MathOp = (a: number, b: number) => number;

const addNumber: MathOp = (a, b) => a + b;
const mulNumber: MathOp = (a, b) => a * b;

// callback
function calculate(x: number, y: number, op: MathOp) {
	return op(x, y);
}

calculate(4, 5, addNumber);

// function overloads
function format(value: string): string;
function format(value: number): string;
function format(value: string | number): string {
	return typeof value === 'number' ? value.toFixed(2) : value.trim();
}

// Union Types, Literal Types and Narrowing

// Union (|)
let ids: string | number;
ids = 101;
ids = 'A101';
ids = true;

// Literal Types

type Direction = 'up' | 'down' | 'left' | 'right';

let move: Direction = 'up';
move = 'forward';

type Dice = 1 | 2 | 3 | 4 | 5 | 6;

// Narrowing

// 1. typeof
function printId(id: string | number): void {
	if (typeof id === 'string') {
		console.log(id.toUpperCase()); // id is string here
	} else {
		console.log(id.toFixed); // id is number here
	}
}

// 2. Truthiness (remove null/undefined)
function greet(name: string | null) {
	if (name) console.log('Hi ' + name);
}

// 3. in operator (check property)
type Fish = { swim: () => void };
type Bird = { fly: () => void };

function moveAnimal(a: Fish | Bird) {
	if ('swim' in a) a.swim();
	else a.fly();
}

// 4. instanceof
function show(d: Date | string) {
	if (d instanceof Date) console.log(d.getFullYear());
}

// Discriminated union
type Circle = { kind: 'circle'; radius: number };
type Square = { kind: 'square'; side: number };
type Shape = Circle | Square;

function area(s: Shape): number {
	switch (s.kind) {
		case 'circle':
			return Math.PI * s.radius ** 2;
		case 'square':
			return s.side ** 2;
	}
}

// Custom type Guard (is)
function isString(val: unknown): val is string {
	return typeof val === 'string';
}

// Interfaces and Intersection types

// Interface = it's a second way to define the object shape

interface newStudent {
	name: string;
	age: number;
	email?: string;
	readonly rollNo: number;
	study(): void; // method
}

const s: newStudent = {
	name: 'Alex',
	age: 20,
	rollNo: 7,
	study() {
		console.log('Studying...');
	}
};

// Extend the interface

interface newPerson {
	name: string;
}

interface Teacher extends newPerson {
	subject: string;
}

const t: Teacher = { name: 'Mr. Rao', subject: 'Maths' };

// Declaration Merging
interface Car {
	brand: string;
}
interface Car {
	year: number;
}

const c: Car = { brand: 'Tata', year: 2024 };

// Intersection (&)
type HasName = { name: string };
type HasAge = { age: number };

type Human = HasName & HasAge;

const h: Human = { name: 'Aman', age: 21 };

// Interface vs Type

// Enums and Type Assertions

// Enums = this is set of the constant value

// Numeric enum (start from 0)
enum newDirection {
	Up, // 0
	Down, // 1
	Left, // 2
	Right // 3
}

let d: newDirection = newDirection.Up;

// Custom start value
enum Status {
	Active = 1,
	Inactive,
	Banned
} // 1, 2, 3

// String enum (clearer when printed)
enum Role {
	Admin = 'ADMIN',
	User = 'USER'
}

// type Role = "ADMIN" | "USER"

console.log(Role.Admin); // "ADMIN"

// const enum: removed at compile time, values inlined
const enum Size {
	Small = 'S',
	Large = 'L'
}

// Type Assertion
let value: unknown = 'hello';
let len = (value as string).length;

const input = document.getElementById('name') as HTMLInputElement;
input.value = 'Alex';

// Old Syntax (not usable in .tsx files)
let len2 = (<string>value).length;

// Non-null assertion (!)
const btn = document.getElementById('btn')!;
btn.addEventListener('click', () => {});

const colors = ['red', 'green'] as const; // readonly ['red', 'green']

// Classes

// Typed Properties
class AnotherStudent {
	name: string;
	age: number;

	constructor(name: string, age: number) {
		this.name = name;
		this.age = age;
	}

	introduce(): string {
		return `I am ${this.name}`;
	}
}

const anotherStudent = new AnotherStudent('Riya', 20);

// Access Modifiers      Where we can Access
// public (default) ---> anywhere
// private          ---> inside class only
// protected        ---> inside class and also the child class
// readonly         ---> you can only set one time inside the constructor and then you can't change

class BankAccount {
	public owner: string;
	private balance: number;
	readonly accNo: number;

	constructor(owner: string, balance: number, accNo: number) {
		this.owner = owner;
		this.balance = balance;
		this.accNo = accNo;
	}

	getBalance(): number {
		return this.balance;
	}
}

const acc = new BankAccount('Aman', 5000, 101);
acc.balance; // Error: private
acc.accNo = 5; // Error: readonly

// Parameter Properties
class Point {
	constructor(
		public x: number,
		private y: number
	) {}
}

// Getter and Setter
class Temp {
	private _c = 0;
	get celsius(): number {
		return this._c;
	}
	set celsius(v: number) {
		if (v < -273) throw new Error('Too Cold');
		this._c = v;
	}
}

// Inheritance (extends, super, protected)
class AnotherPerson {
	constructor(protected name: string) {}
}

class Teacher extends AnotherPerson {
	constructor(
		name: string,
		public subject: string
	) {
		super(name);
	}

	info(): string {
		return `${this.name} teaches ${this.subject}`;
	}
}

// interface
interface NewShape {
	area(): number;
}

class NewCircle implements NewShape {
	constructor(private r: number) {
		this.r = r;
	}
	area(): number {
		return Math.PI * this.r ** 2;
	}
}

// Abstract Class
abstract class Animal {
	abstract makeSound(): void;
	move() {
		console.log('Moving');
	}
}

class Dog extends Animal {
	makeSound(): void {
		console.log('Woof');
	}
}

new Animal(); // Error


// Static members 
class Counter {
	static count = 0;
	static inceament() { Counter.count++ }
}

Counter.inceament()

// Generic

function firstAny(arr: any[]): any { return arr[0]; }
const firstElement = firstAny([1, 2]) // Safety because type is any

function first<T>(array: <T>[]): T { return array[0]; }
const b = first([1, 2]); // T inferred as number
const c = first(['x', 'y']); // T inferred as string
const d = first<boolean>([true]) // T given explicitly

// Multiple type parameters
function pair<K, V>(key: K, value: V): [K, V] {
	return [key, value]
}

pair('age', 20); // ['age', 20]

// Generic interface/ type
interface ApiResponse<T> {
	status: number;
	data: T;
}

const response: ApiResponse<{ name: string }> = {
	status: 200,
	data: { name: "Riya" }
}

type Box<T> = { value: T }

// Generic Class
class Stack<T> {
	private items: T[] = [];
	push(item: T) { this.items.push(item) };
	pop(): T | undefined { return this.items.pop(); }
}

const nums = new Stack<number>();
nums.push(10)
nums.push("10") // Error

// Constraints (extends) = Using this we tell what it is T and we can set the limit also
function getLength<T extends { length: number }>(item: T): number {
	return item.length
}

getLength("hello") // OK
getLength([1, 2]) // Ok
getLength(10); // Error: number has no length

// Default type parameter
type Container<T = string> = { value: T }
const newContainer: Container = { value: '12' }

// Type Operators and Utility Types

// typeof = get the type of variable
const config = { port: 3000, host: 'localhost' };
type Config = typeof config // { post: number, host: string }

// keyof = Find the Union of all keys of object type

type anotherStudent = { name: string; age: number };
type StudentKeys = keyof Student // "name" | "age"

function getProp<T, K extends keyof T>(obj: T, key: K): T[K] {
	return obj[key]
}

getProp({ name: "Alex", age: 20 }, 'name'); // Ok
getProp({ name: 'Aman', age: 20 }, 'city') // Error

// Indexed Access = find the type of any one property
type AgeType = anotherStudent["age"]; // number

// Mapped Types = Looping the keys and create new type
type AllStrings<T> = { [ K in keyof T ]: string };
type S = AllStrings<anotherStudent>; // { name: string, age: string }

// conditional types = type level if/else;
type IsString<T> = T extends string ? 'Yes' : 'No';
type A = IsString<'hi'> // 'Yes'
type B = IsString<5> // 'No'

// Built-in Utility types
interface AnotherUser {
	id: number,
	name: string,
	email: string,
}

// Partial<T> ---> Partial<User>
// Required<T> ---> Required<User>
// Readonly<T> ---> Readonly<User>
// Pick<T, K> ---> Pick<User, "id" | "name">
// Omit<T, K> ---> Omit<User, 'id'>
// Record
// Exclude
// Extract
// NonNullable
// ReturnType<F>
// Parameters<F>
// Awaited<T>

function updateUser(id: number, changes: Partial<AnotherUser>){}
updateUser(1, { name: 'New name' })

type PublicUser = Omit<AnotherUser, 'email'>

// Modules and Async Code

// Modules

// math.ts
export function addTwoNumber(a: number, b: number): number { return a + b }
export const PI = 3.14;
export default class Calculator {}

export interface Point { x: number, y: number }

// app.ts
// import Calculator, { add, PI } from './math'
// import { PI } from './math'
// import type { Point } from './math'


// Async always return Promise
type Post = { id: number, title: string };

async function getPost(id: number): Promise<Post> {
	const res = await fetch(`https://api.example.com/posts/${id}`);
	return res.json() as Promise<Post>
}

const post = await getPost(1); // post: Post

function wait(ms: number): Promise<void> {
	return new Promise((resolve) => setTimeout(resolve, ms))
}

// npm install --save-dev @types/node @types/lodash