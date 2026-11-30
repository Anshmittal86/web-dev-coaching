import multiply, { add } from './math.mjs'; // .js and .mjs must include

// import { add as plus } from './math.mjs' (Rename named export)
// import multiplyTwoNumber from './math.mjs' (Rename default export)

const addition = add(2, 3);
const multiplication = multiply(3, 4);
console.log(addition, multiplication);
