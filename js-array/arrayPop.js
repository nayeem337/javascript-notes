/**
 * ============================================================================
 *       JAVASCRIPT ARRAY .pop(): SHESHER ELEMENT REMOVE & CAPTURE KORA
 * ============================================================================
 * Concept: `.push()` jemon array-er ekdom SHESHE item ADD kore, thik ulto
 *          vabe `.pop()` array-er ekdom SHESHER (last) element-ta REMOVE kore!
 *          (Banglay: Line-er ekdom pichoner manush-take ber kore deya).
 *
 * Key Rules:
 *  - `.pop()` mul (original) array-take shorasori poriborton (mutate) kore.
 *  - `.pop()` kono parameter/argument ney na—bracket faka `()` thake!
 *    (Vitore kono value dileo JS sheta ignore kore shesher item-tai kate).
 *  - `const` diye array declare korleo `.pop()` kaj kore (karon puro box
 *    replace hocche na, shudhu vitorer item ber hocche).
 *
 * Return Value (Super Important — push vs pop):
 *  - `.push()` return kore -> array-er NOTUN length (shongkha).
 *  - `.pop()`  return kore -> REMOVE HOYE JAOA shei item-ta!
 *    (Tai chaile shetake notun variable-e save kore rakha jay, jemon `out1`).
 * ============================================================================
 */


/**
 * 1. VIDEO EXAMPLE: REMOVING LAST ELEMENTS & SAVING THEM
 * ----------------------------------------------------------------------------
 * Step-by-Step Trace:
 *  - Shuru-te `friends` = [ 'balam', 'kalam', 'salam', 'gelam', 'pailam' ]
 *  - 1st `friends.pop()` -> `'pailam'` remove hoye `out1` box-e save holo!
 *                           Baki array: [ 'balam', 'kalam', 'salam', 'gelam' ]
 *  - 2nd `friends.pop()` -> `'gelam'` remove hoye `out2` box-e save holo!
 *                           Baki array: [ 'balam', 'kalam', 'salam' ]
 */

const friends = ['balam', 'kalam', 'salam', 'gelam', 'pailam'];
// friends.push('khailam');

console.log("Initial :", friends);
// Output: [ 'balam', 'kalam', 'salam', 'gelam', 'pailam' ]

const out1 = friends.pop();
console.log("1st pop :", friends);
// Output: [ 'balam', 'kalam', 'salam', 'gelam' ]

const out2 = friends.pop();
console.log("2nd pop :", friends);
// Output: [ 'balam', 'kalam', 'salam' ]

console.log("Removed :", out1, out2);
// Output: pailam gelam


/**
 * 2. REAL-WORLD SOFTWARE EXAMPLES (APPS & WEBSITES)
 * ----------------------------------------------------------------------------
 * A) Undo Feature (MS Word / VS Code / Photoshop — Ctrl + Z):
 *    - Tumhi ja kaj koro shob ekta array-te (Stack: Last-In, First-Out)
 *      `.push()` hote thake. Jokhon `Ctrl + Z` chapo, tokhon `.pop()` diye
 *      shobar shesher kaj-ta ber kore undo kora hoy!
 *
 * B) Browser History Back Button:
 *    - Visit kora page-gulo array-te push hoy; "Back" button chaple last
 *      page-ta pop hoye ager page-e niye jay.
 */

const actionHistory = ['Typed Header', 'Added Image', 'Changed Font'];
const undoneAction = actionHistory.pop();

console.log("\n--- Real-World Undo Example ---");
console.log("Undone Action     :", undoneAction);       // Output: Changed Font
console.log("Remaining Actions :", actionHistory);      // Output: [ 'Typed Header', 'Added Image' ]


/**
 * 3. COMMON TRAPS & EDGE CASES
 * ----------------------------------------------------------------------------
 * Trap A (Calling .pop() on an Empty Array):
 *  - Khali array-te `.pop()` chalale kono error dey na—return kore `undefined`
 *    ebong length `0`-i thake.
 *
 * Trap B (Passing an Argument to .pop()):
 *  - Onno programming language-er (jemon Python) moto `arr.pop(0)` ba
 *    `arr.pop(10)` dile JS specific index/value kate na! Argument ignore kore
 *    shesher item-tai remove kore dey.
 */

const emptyArr = [];
console.log("\n--- Traps & Edge Cases ---");
console.log("Empty pop result  :", emptyArr.pop());     // Output: undefined

const nums = [10, 20, 30];
nums.pop(10);                                           // 10 ignore korbe, 30 katbe!
console.log("After nums.pop(10):", nums);               // Output: [ 10, 20 ]