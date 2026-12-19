/**
 * ============================================================================
 *    JAVASCRIPT Array.isArray(): KONO VARIABLE ARRAY KI NA CHECK KORA
 * ============================================================================
 * Concept: Ekta variable asholei Array ki na, sheta check korar jonno
 *          `Array.isArray(...)` method use kora hoy.
 *
 * Keno `typeof` Diye Check Kora Jay Na?
 *  - JavaScript-e `typeof friends` dile output ashe `'object'`, `'array'` noy!
 *  - Tai kono value Array ki na confirm korte `Array.isArray(value)` use hoy.
 *
 * Key Rules:
 *  - Return Value: Boolean (`true` othoba `false`).
 *      - Array hole (khali `[]` holeo)                      --> `true`
 *      - Array na hole (String, Number, Object, null, etc.) --> `false`
 *  - Case-Sensitive Syntax: Prothome boro hater `Array`, tarpor `.isArray(...)`.
 *  - Original variable/array poriborton (mutate) kore na.
 *
 * Syntax:
 *   Array.isArray(variableName)
 * ============================================================================
 */


/**
 * 1. VIDEO EXAMPLE: CHECKING ARRAY vs NON-ARRAY VALUES
 * ----------------------------------------------------------------------------
 * Step-by-Step Trace:
 *  - `friends` -> Elements-soho Array -> `true`
 *  - `nums`    -> Khali Array `[]`    -> `true` (Khali holeo eta Array!)
 *  - `food`    -> String (`'...'`)    -> `false`
 *  - `age`     -> Number (`15`)       -> `false`
 */

const friends = ['balam', 'kalam', 'salam', 'gelam', 'pailam'];

const nums = [];

const food = 'ros o gol l a';

const age = 15;

console.log(Array.isArray(friends));             // Output: true
console.log(Array.isArray(nums));                // Output: true
console.log(Array.isArray(food));                // Output: false
console.log(Array.isArray(age));                 // Output: false


/**
 * 2. REAL-WORLD SOFTWARE EXAMPLE: API / USER DATA VALIDATION
 * ----------------------------------------------------------------------------
 * Scenario: Backend/API theke data ashle `.push()`, `.includes()`, ba
 *           `.length` chalano-r age check kora hoy data-ta asholei Array ki
 *           na, jate bhul data type ashle app crash (TypeError) na kore.
 */

console.log("\n--- 2. Real-World Validation Example ---");

const apiResponse = ['Laptop', 'Phone', 'Tablet'];

if (Array.isArray(apiResponse)) {
    console.log("Valid Array! Total items:", apiResponse.length); // Output: Valid Array! Total items: 3
}
else {
    console.log("Error: Expected an array!");
}


/**
 * 3. COMMON TRAPS & QUICK CHECKS (typeof vs Array.isArray)
 * ----------------------------------------------------------------------------
 * Trap A (`typeof` Confusion):
 *  - `typeof friends` -> `'object'` (Array-o JS-e ek dhoroner special Object)
 *  - `typeof null`    -> `'object'` (Purano JS quirk)
 *  - Kintu `Array.isArray(friends)` -> `true`, `Array.isArray(null)` -> `false`
 *
 * Trap B (Wrong Method Call):
 *  - `friends.isArray()` likhle TypeError dibe! Eta `Array`-er static method,
 *    tai `Array.isArray(friends)` likhte hoy.
 *
 * Trap C (String Looks Like an Array):
 *  - String-e `.length` ar `[0]` index kaj korleo String kono Array noy
 *    (`Array.isArray('[]')` ba `Array.isArray('hello')` -> `false`).
 *
 * Trap D (Plain Object):
 *  - `{}` ba array-er moto dekhte object (`{ 0: 'a', length: 1 }`) dileo
 *    `Array.isArray(...)` returns `false`.
 */

console.log("\n--- 3. Traps & Extra Checks ---");

console.log("typeof friends           :", typeof friends);            // Output: object
console.log("typeof null              :", typeof null);               // Output: object
console.log("Array.isArray(null)      :", Array.isArray(null));       // Output: false
console.log("Array.isArray({})        :", Array.isArray({}));         // Output: false
console.log("Array.isArray('[]')      :", Array.isArray('[]'));       // Output: false
console.log("Array.isArray(undefined) :", Array.isArray(undefined));  // Output: false
console.log("Array.isArray(true)      :", Array.isArray(true));       // Output: false