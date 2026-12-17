/**
 * ============================================================================
 *       JAVASCRIPT ARRAY INTRODUCTION: STORING MULTIPLE VALUES IN ONE BOX
 * ============================================================================
 * Concept: Eto din amra ekta variable-e shudhu EKTA value rakhtam
 *          (jemon: `const num1 = 12;`). Kintu real life-e jodi 50-ta bondhur
 *          naam ba 100-ta product-er dam rakhte hoy, tahole 100-ta alada
 *          variable banano khub kothin ar messy hoye jay!
 *
 * Solution — Array:
 *  - Array hocche emon ekta special box (list), jar vitore ekta variable-er
 *    moddhei EKADHIK value serial kore rakha jay.
 *  - Prottek-ta value-ke 'Element' (ba item) bole, ar tara comma `,` diye
 *    alada kora thake.
 *
 * Bracket Cheat Sheet (Programming-e 3 Dhoroner Bracket):
 *  - `()` -> Parentheses / First Bracket  : Condition (`if`), `console.log()`
 *  - `{}` -> Curly Braces / Second Bracket: Code block (`if-else` er body), Object
 *  - `[]` -> Square Brackets / Third Bracket: ARRAY! (Box shuru `[` ar shesh `]`)
 * ============================================================================
 */


/**
 * 1. THE PROBLEM: WHY NOT SEPARATE VARIABLES OR ONE BIG NUMBER?
 * ----------------------------------------------------------------------------
 * - Problem A: `num1`, `num2`, `num3`, `num4` diye alada alada variable
 *   likhle 1000-ta student-er marks rakhte 1000-ta variable lagbe!
 * - Problem B: Shob number-ke ekshathe jura lagiye (`1222442412412`) rakhle
 *   computer ar alada kore bujhbe na kon number-ta koto chilo!
 */

// --- Puraton & Vul Poddhoti (Commented Out) ---
// const num1 = 12;
// const num2 = 22;
// const num3 = 442;
// const num4 = 442;

// const numbers = 1222442412412; // Evabe rakhle number-gulo mishe ekta hoye jay!
// (), {}, []                     // Bracket reminder: Array-te `[]` lage!


/**
 * 2. DECLARING ARRAYS (VIDEO EXAMPLES — 4 TYPES OF DATA)
 * ----------------------------------------------------------------------------
 * Syntax: `const arrayName = [item1, item2, item3, ...];`
 */

// A) Number Array (Shudhu shongkha rakha)
const numbers = [12, 22, 54, 65];

// B) String Array (Shudhu text/naam rakha — prottek-ta quote '' er vitore)
const friends = ['Abul', 'babul', 'cabul', 'dabul', 'bulbul'];

// C) Boolean Array (Shudhu true/false flag rakha)
const passed = [true, false, true, false];

// D) Mixed Array (Alada alada data type ekshathe: Number, String, Boolean, Float)
// Note: JavaScript technical-ly mixed array allow kore, kintu clean code ar
//       future-e loop/calculation korar subidhar jonno generally ek-e array-te
//       EK-E dhoroner data type rakha-i best practice!
const mixedArray = [12, 'Alahbad', true, 45.566];

console.log("Numbers Array :", numbers);
console.log("Friends Array :", friends);
console.log("Passed Array  :", passed);
console.log("Mixed Array   :", mixedArray);


/**
 * 3. REAL-WORLD SOFTWARE EXAMPLES (APPS & WEBSITES)
 * ----------------------------------------------------------------------------
 * Real project-e tumi prai-i Array dekhbe:
 *  - E-Commerce (Daraz) : Shopping cart-e add kora product price list
 *  - Social Media       : User-er friend list ba notification list
 *  - School/College App : Class-er shob student-er exam pass/fail status
 */

const cartPrices = [450, 1200, 350, 899];
const menuItems = ['Burger', 'Pizza', 'Pasta', 'Cold Coffee'];
const attendanceStatus = [true, true, false, true, true];

console.log("\n--- Real-World Examples ---");
console.log("Cart Prices :", cartPrices);
console.log("Menu Items  :", menuItems);
console.log("Attendance  :", attendanceStatus);


/**
 * 4. IMPORTANT INTERVIEW & GOTCHA NOTES (typeof vs Array.isArray)
 * ----------------------------------------------------------------------------
 * Trap: Array-r `typeof` check korle JS `'array'` dekhay na—dekhay `'object'`!
 *       (Karon JavaScript-e Array bhitore ek dhoroner special Object).
 *
 * Solution: Kono variable sotti-i Array ki na check korte `Array.isArray(...)`
 *           use korte hoy. Eta `true` othoba `false` return kore.
 *
 * Note on `const`:
 *  - Array declare korar somoy generally `const` use kora hoy (jemon:
 *    `const numbers = [...]`). Ete puro variable-ta onno kichu diye replace
 *    kora jay na, tobe porer lesson-gulote dekhbo array-r vitorer item push/pop
 *    ba change kora jay!
 */

console.log("\n--- Type Checking ---");
console.log("typeof numbers        :", typeof numbers);          // Output: object (JS Gotcha!)
console.log("Array.isArray(numbers):", Array.isArray(numbers));  // Output: true
console.log("Array.isArray(123)    :", Array.isArray(123));      // Output: false