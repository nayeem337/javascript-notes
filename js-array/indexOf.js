/**
 * ============================================================================
 *    JAVASCRIPT ARRAY .indexOf(): ELEMENT-ER POSITION (INDEX) BER KORA
 * ============================================================================
 * Concept: `.includes()` shudhu bole dey item-ta array-te ache ki na
 *          (`true` / `false`). Kintu item-ta KOTO NUMBER INDEX-e ache sheta
 *          jante chaile `.indexOf()` method use kora hoy!
 *
 * Visual Map of `friends = ['balam', 'kalam', 'salam', 'gelam', 'pailam']`:
 *
 *   Value :  'balam'  'kalam'  'salam'  'gelam'  'pailam'
 *   Index :    [0]      [1]      [2]      [3]      [4]
 *
 * Key Rules:
 *  - Return Value:
 *      - Item paoa gele   --> Prothom match-er exact index (0, 1, 2, ...)
 *      - Item na paoa gele --> `-1`  (Karon valid index shuru hoy `0` theke!)
 *  - Original array poriborton (mutate) kore na.
 *  - Case-Sensitive: `'gelam'` ar `'Gelam'` alada value.
 *  - Strict Comparison (`===`): Number `20` ar String `'20'` match kore na.
 *
 * Syntax:
 *   arrayName.indexOf(searchElement)
 *   arrayName.indexOf(searchElement, fromIndex)  // optional start index
 * ============================================================================
 */


/**
 * 1. VIDEO EXAMPLE: FINDING INDEX & HANDLING MISSING ITEM (-1)
 * ----------------------------------------------------------------------------
 * Step-by-Step Trace:
 *  - `friends.indexOf('gelam')`  -> `'gelam'` ache index `3`-te -> Output: 3
 *  - `friends.indexOf('tomato')` -> `'tomato'` array-te nei      -> Output: -1
 */

const friends = ['balam', 'kalam', 'salam', 'gelam', 'pailam'];

console.log(friends.indexOf('gelam'));           // Output: 3
console.log(friends.indexOf('tomato'));          // Output: -1


/**
 * 2. REAL-WORLD SOFTWARE EXAMPLE: ITEM KHUNJE UPDATE KORA
 * ----------------------------------------------------------------------------
 * Scenario: Shopping cart-e `'Shoes'`-ke change kore `'Sneakers'` banate
 *           chaile age `.indexOf()` diye position ber korte hoy, tarpor oi
 *           index-e notun value boshano hoy (index !== -1 check kore!).
 */

console.log("\n--- 2. Real-World Update Example ---");

const cart = ['Shirt', 'Pant', 'Shoes', 'Cap'];
const shoesIndex = cart.indexOf('Shoes');        // Output: 2

if (shoesIndex !== -1) {
    cart[shoesIndex] = 'Sneakers';               // cart[2] = 'Sneakers'
    console.log("Updated Cart:", cart);          // Output: [ 'Shirt', 'Pant', 'Sneakers', 'Cap' ]
}
else {
    console.log("Item not found in cart.");
}


/**
 * 3. DUPLICATES, fromIndex & .lastIndexOf()
 * ----------------------------------------------------------------------------
 * - Array-te eki value ekadhik bar thakle `.indexOf()` shudhu PROTHOM
 *   occurrence-er index return kore.
 * - Optional 2nd parameter (`fromIndex`) diye kotha theke khujbe bole deya jay.
 * - Shesher dik theke khujte chaile `.lastIndexOf()` use korte paro.
 */

console.log("\n--- 3. Duplicates & fromIndex ---");

const marks = [50, 80, 90, 80, 70];
console.log("First 80              :", marks.indexOf(80));       // Output: 1
console.log("80 from index 2       :", marks.indexOf(80, 2));    // Output: 3
console.log("Last 80 (lastIndexOf) :", marks.lastIndexOf(80));   // Output: 3


/**
 * 4. COMMON TRAPS & INTERVIEW NOTES
 * ----------------------------------------------------------------------------
 * Trap A (Index 0 is FALSY — BIGGEST BEGINNER BUG!):
 *  - `'balam'` ache index `0`-te. `0` JavaScript-e Falsy value!
 *  - Tai `if (friends.indexOf('balam'))` likhle JS `0`-ke `false` dhore
 *    `else` block-e chole jabe — jodio `'balam'` array-te ache!
 *  - Golden Rule: Existence check korte `!== -1` use koro (ba `.includes()`).
 *
 * Trap B (Case-Sensitive & Data Type Strictness):
 *  - `'Gelam'` ba `'20'` (Number 20-er jaygay) dile `-1` return kore.
 *
 * Trap C (NaN Limitation):
 *  - `.indexOf(NaN)` returns `-1` (karon `NaN === NaN` holo `false`).
 *  - `NaN` check korte `.includes(NaN)` use korte hoy.
 *
 * Quick Comparison (.includes vs .indexOf):
 *  - Shudhu "ache ki na?" (true/false) dorkar -> `.includes()`
 *  - Item-er exact "position" (0, 1, 2...) dorkar -> `.indexOf()`
 */

console.log("\n--- 4. Traps & Gotchas ---");

const balamIndex = friends.indexOf('balam');     // 0
if (balamIndex !== -1) {                         // Vul: if (balamIndex)
    console.log("balam found at index:", balamIndex); // Output: balam found at index: 0
}

console.log("Case-sensitive ('Gelam'):", friends.indexOf('Gelam'));  // Output: -1

const scores = [10, 20, 30];
console.log("Type mismatch ('20')    :", scores.indexOf('20'));      // Output: -1

const withNaN = [1, NaN, 3];
console.log("NaN with indexOf        :", withNaN.indexOf(NaN));      // Output: -1
console.log("NaN with includes       :", withNaN.includes(NaN));     // Output: true