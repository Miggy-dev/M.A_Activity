/* import { hello, helloName} from './display.js'; */
/* import {sum,diff,qoutient, product} from './compute.js'; */

/* hello();

helloName('juan miguel'); */


/* const add = sum(1,1);
console.log('The sum is', add); */

/* console.log("The sum is:",sum(10,10));
console.log("The difference is:",diff(10,10));
console.log("The qoutient is:",qoutient(10,10));
console.log("The product is:",product(10,10));
 */
import { age , adult ,senior } from "./ageChecker.js"; 
import { negative,positive,zero,even,odd } from "./numChecker.js"; 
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