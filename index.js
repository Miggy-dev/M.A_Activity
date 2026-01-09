
import { age , adult , senior } from "./activities/ageChecker/index.js";
import { negative, positive, zero, even, odd } from "./activities/numChecker/index.js";
const num = 30;

console.log("Is Minor:",age(num))
console.log("IS Adult:",adult(num))
console.log("Is Senior:",senior(num))

console.log("-----NUMBER CHECKER-----")

console.log("Is Negative:",negative(num))
console.log("Is Positive:",positive(num))
console.log("Is Zero:",zero(num))
console.log("Is Even:",even(num))
console.log("Is Odd:",odd(num))

// To run activity demos:
// node activities/display/demo.js
// node activities/compute/demo.js