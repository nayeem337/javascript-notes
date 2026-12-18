/**
 * ============================================================================
 *       JAVASCRIPT ARRAY INDEX: GET & SET ELEMENT VALUE BY INDEX
 * ============================================================================
 * Concept: Array-er vitore prottek-ta item-er ekta nirdishto position number
 *          thake—etake programming-e 'Index' bole.
 *
 * CRITICAL RULE (Zero-Based Indexing):
 *  - JavaScript-e array count (length) shuru hoy `1` theke,
 *    kintu INDEX (position) shuru hoy `0` theke!
 *
 * Visual Map of `numbers = [88, 77, 99, 421, 54, 63]`:
 *
 *   Value :   88     77     99     421     54     63
 *   Index :  [0]    [1]    [2]     [3]    [4]    [5]
 *   Count :  1st    2nd    3rd     4th    5th    6th   (Total length = 6)
 *
 * Quick Formula:
 *  - 1st item  --> `array[0]`
 *  - N-th item --> `array[N - 1]`  (jemon: 4th item -> `numbers[3]`)
 *  - Last item --> `array[array.length - 1]`
 * ============================================================================
 */

const numbers = [88, 77, 99, 421, 54, 63];

// Puro array ekshathe print kora
console.log(numbers);                            // Output: [ 88, 77, 99, 421, 54, 63 ]


/**
 * 1. GET ELEMENT VALUE BY INDEX (Index Diye Value Ber Kora)
 * ----------------------------------------------------------------------------
 * Syntax: `arrayName[indexNumber]`
 *
 * Keno Variable-e Store Kori?
 *  - `console.log(numbers[3])` shudhu terminal-e value dekhay.
 *  - Kintu poroborti calculation ba condition-e use korte chaile shetake
 *    notun variable-e (`const fourth = numbers[3];`) save kore rakha hoy.
 */

// get element value by index
console.log("Index 0 (1st):", numbers[0]);       // Output: 88
console.log("Index 1 (2nd):", numbers[1]);       // Output: 77
console.log("Index 2 (3rd):", numbers[2]);       // Output: 99
console.log(numbers[3]);                         // Output: 421

// Nirdishto index-er value notun variable-e save kora
const fourth = numbers[3];
console.log(fourth);                             // Output: 421


/**
 * 2. SET OR UPDATE ELEMENT VALUE BY INDEX (Value Poriborton Kora)
 * ----------------------------------------------------------------------------
 * Normal Variable vs Array Element Update:
 *  - Normal `let` variable-e jevabe notun man boshai (`abc = 99;`), thik
 *    eki vabe array-er kono index-eo notun man boshiye ager value replace
 *    kora jay (`numbers[1] = 999;`).
 *
 * INTERVIEW & GOTCHA NOTE (`const` Array Update Hoy Kivabe?):
 *  - Kheyal koro: `numbers` kintu `const` diye declare kora, tao
 *    `numbers[1] = 999;` kono error charai kaj korche!
 *  - Karon: `const` puro box-ta (`numbers = [1, 2, 3]`) replace korte dey na,
 *    kintu box-er vitorer item change (mutate) korte dey!
 */

// set or update element value by index
let abc = 45;
abc = 99;                                        // Variable-er man 45 theke 99 holo

numbers[1] = 999;                                // Index 1-er 77 change hoye 999 holo
console.log(numbers);                            // Output: [ 88, 999, 99, 421, 54, 63 ]


/**
 * 3. REAL-WORLD SOFTWARE EXAMPLES (APPS & WEBSITES)
 * ----------------------------------------------------------------------------
 * A) Tournament / Quiz Leaderboard:
 *    - 1st place winner-er naam index `0`-te, 2nd place index `1`-e thake.
 *      Notun winner ashle index update kore deya hoy.
 *
 * B) E-Commerce Cart Item Update:
 *    - Customer 2nd product-er quantity change korle oi index-er subtotal
 *      update kore notun bill calculate kora hoy.
 */

const leaderboard = ['Rafi', 'Karim', 'Sadia', 'Nayeem'];
console.log("\n--- Real-World Leaderboard ---");
console.log("Champion (1st):", leaderboard[0]);  // Output: Rafi
console.log("Last Rank:", leaderboard[leaderboard.length - 1]); // Output: Nayeem

// Karim er jaygay Nayeem 2nd position-e uthe gelo:
leaderboard[1] = 'Nayeem';
console.log("Updated Leaderboard:", leaderboard); // Output: [ 'Rafi', 'Nayeem', 'Sadia', 'Nayeem' ]

// Cart price update example:
const cartPrices = [450, 1200, 300];
cartPrices[1] = 950;                             // 2nd product-e discount lagano holo
const totalBill = cartPrices[0] + cartPrices[1] + cartPrices[2];
console.log("Updated Total Bill:", totalBill);   // Output: 1700


/**
 * 4. COMMON TRAPS & MODERN SHORTCUT (.at())
 * ----------------------------------------------------------------------------
 * Trap A (Out-of-Bounds Index):
 *  - Array-te je index nei (jemon: `numbers[10]` ba `numbers[-1]`), sheta get
 *    korle JavaScript error dey na—return kore `undefined`!
 *
 * Trap B (Negative Index & Modern `.at()` Method):
 *  - Python-er moto `numbers[-1]` dile JS-e last item ashe na, `undefined` ashe.
 *  - Last item sohoje pete `numbers[numbers.length - 1]` othoba modern ES2022
 *    method `numbers.at(-1)` use korte paro!
 *
 * Trap C (Empty Slots / Sparse Array):
 *  - Index skip kore majhkhane faka rekhe value assign korle (jemon: length 2
 *    thakte `arr[5] = 60` dile) majher ghorgulo `<3 empty items>` hoye jay—
 *    eta real project-e avoid kora bhalo.
 */


console.log("\n--- Traps & Modern Shortcut ---");
console.log("Out of bounds (numbers[10]):", numbers[10]);            // Output: undefined
console.log("Negative bracket (numbers[-1]):", numbers[-1]);         // Output: undefined
console.log("Last item via length:", numbers[numbers.length - 1]);   // Output: 63
console.log("Last item via .at(-1):", numbers.at(-1));               // Output: 63

const sparseDemo = [10, 20];
sparseDemo[5] = 60;
console.log("Sparse array trap:", sparseDemo);                       // Output: [ 10, 20, <3 empty items>, 60 ]
console.log("Sparse array length:", sparseDemo.length);              // Output: 6