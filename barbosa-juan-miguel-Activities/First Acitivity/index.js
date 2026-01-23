
import { age , adult , senior } from "../Numbers/ageChecker.js";
import { negative, positive, zero, even, odd } from "../Numbers/numChecker.js";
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
