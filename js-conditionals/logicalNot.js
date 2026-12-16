/**
 * ============================================================================
 *    JAVASCRIPT LOGICAL NOT (!), DOUBLE NOT (!!), TRUTHY & FALSY SHORTCUTS
 * ============================================================================
 * Concept: Professional JavaScript developer-ra `=== true` ba `=== false` bar
 *          bar na likhe Truthy/Falsy shortcut ebong Logical NOT (`!`) operator
 *          use kore code-ke choto o clean rakhe.
 *
 * Quick Cheat Sheet — JS-e Kon Value-gulo FALSY (Mittha)?
 *  JavaScript-e matro 6-ta value-ke 'Falsy' dhore neya hoy:
 *    1. `false`
 *    2. `0` (Zero)
 *    3. `""` or `''` (Empty String - vitor-e kono space-o nei)
 *    4. `null`
 *    5. `undefined`
 *    6. `NaN` (Not a Number)
 *  --> Ei 6-ta chara baki SHOB kichu (jemon: `true`, `10`, `-5`, `"hello"`,
 *      `"0"`, `"false"`, `[]`, `{}`) JS-er kache 'Truthy' (Sotti)!
 * ============================================================================
 */


/**
 * 1. TRUTHY SHORTHAND: if (isLeader) vs if (isLeader === true)
 * ----------------------------------------------------------------------------
 * Concept: `if (...)` er bracket-er vitore JS nije thekei check kore value-ta
 *          Truthy ki na! Tai variable-er man age thekei Boolean (`true`/`false`)
 *          ba Truthy hole alada kore `=== true` lekhar kono proyojon nei.
 *
 * Comparison:
 *  - Lomba niyom : `if (isLeader === true)`
 *  - Pro shortcut: `if (isLeader)`  <-- Duita 100% ek e kaj kore!
 */

const isLeader = true;

// --- Puraton Lomba Niyom ---
// if (isLeader === true) {
//     console.log('leader asche! chair charo');
// }
// else {
//     console.log('vitore dukte dibi na');
// }

// --- Clean Truthy Shortcut ---
if (isLeader) {
    console.log('1. leader asche! chair charo');       // Output: leader asche! chair charo
}
else {
    console.log('1. vitore dukte dibi na');
}


/**
 * 2. LOGICAL NOT OPERATOR (!) -> ULTO KORE DEYA & FALSY SHORTCUT
 * ----------------------------------------------------------------------------
 * Concept: `!` (Exclamation mark) holo 'Logical NOT' operator. Etar kaj hocche
 *          sotti-ke mittha ar mittha-ke sotti banano (Flip kora):
 *            - `!true`  --> `false`
 *            - `!false` --> `true`
 *
 * Why Use `!variable`?
 *  - Jokhon amra check korte chai kono kaj "HOYNI" (`=== false`) ba kono
 *    input box "KHALI" (`null` / `""` / `undefined`), tokhon `=== false` na
 *    likhe shamne ekta `!` boshiye dei!
 *
 * Video Example Breakdown:
 *  - `const isPassed = false;` (Student fail korche)
 *  - `!isPassed` mane `!false`, jar man `true`! Tai `if (!isPassed)` block-e
 *    dhukbe.
 */

const isPassed = false;

// --- Puraton Lomba Niyom ---
// if (isPassed === false) { ... }

// --- Smart Logical NOT (!) Shortcut ---
if (!isPassed) {
    console.log('2. toke biya diya dimu');             // Output: toke biya diya dimu
}
else {
    console.log('2. tumi amader noyon er moni');
}


/**
 * 3. REAL-WORLD SOFTWARE EXAMPLES OF (!) — TRUTHY & FALSY CHECKS
 * ----------------------------------------------------------------------------
 * Example A (Authentication / Login Guard):
 *  - Website-e user login kora na thakle (`isLogged = false`), `!isLogged`
 *    `true` hobe ar take Login page-e pathiye dibe.
 *
 * Example B (Empty / Null Input Check):
 *  - Form submit korar somoy kono field khali (`null` ba `""`) thakle
 *    `!inputValue` `true` hoy ar user-ke warning dey.
 *
 * Example C (Search Bar / User Input Validation):
 *  - User kichu type korle (`"someValue"` -> Truthy), `!userInput` hobe
 *    `false`, tai `else` block-e giye user-er lekha-ta process korbe!
 */

// Example A: Login Check
let isLogged = false;
if (!isLogged) {
    console.log("3A. User is not logged in");          // Output: User is not logged in
}

// Example B: Checking for Falsy Values (null / empty)
let inputValue = null;
if (!inputValue) {
    console.log("3B. Input value is falsy");           // Output: Input value is falsy
}

// Example C: Checking for Truthy Values (Valid text input)
let userInput = "someValue";
if (!userInput) {
    console.log("3C. User input is empty");
}
else {
    console.log("3C. User input is: " + userInput);    // Output: User input is: someValue
}


/**
 * 4. DOUBLE NOT OPERATOR (!!) -> FORCEFUL BOOLEAN CONVERTER
 * ----------------------------------------------------------------------------
 * Concept: `!!` (Double Exclamation) kono alada operator na—eta duibar `!`
 *          chalano! Etar kaj hocche jekono value-ke (Number, String, null,
 *          undefined) jor kore exact Boolean (`true` othoba `false`)-e convert
 *          kora.
 *
 * Step-by-Step Math (`let userId = 10;`):
 *  - `userId`   --> `10` (Eta ekta Number, Truthy value)
 *  - `!userId`  --> `10` jehetu Truthy, ekta `!` dile ulte hoye jabe `false`
 *  - `!!userId` --> `false`-er shamne arekta `!` dile abar ulte hoye jabe `true`!
 *
 * Summary Formula:
 *  - `!!truthyValue` --> returns `true`
 *  - `!!falsyValue`  --> returns `false`
 *
 * Real-World Software Example:
 *  - Database theke user-er ID (`10`) ashle amra `const hasUser = !!userId;`
 *    likhe ekta pure `true`/`false` flag banai, jate UI-te button show/hide
 *    korte subidha hoy.
 */

console.log("\n--- Double Not (!!) Output ---");
console.log("!!true  :", !!true);                      // Output: true
console.log("!!false :", !!false);                     // Output: false

let userId = 10;
console.log("!!userId:", !!userId);                    // Output: true  (Converted to Boolean)
console.log("!userId :", !userId);                     // Output: false (Flipped to Boolean)
console.log("userId  :", userId);                      // Output: 10    (Original value unchanged)

let emptyCart = 0;
console.log("Has Items in Cart (!!emptyCart):", !!emptyCart); // Output: false (0 is Falsy)