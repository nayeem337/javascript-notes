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
 *    (Chaile direct `friends.pop()` diye shudhu delete-o korte paro, abar
 *     variable-e save kore rakhte-o paro, jemon `const out1 = ...`).
 * ============================================================================
 */



/**
 * 1. BASIC .pop(): DIRECTLY REMOVING LAST ELEMENTS (SIMPLE EXAMPLE)
 * ----------------------------------------------------------------------------
 * Concept: Jokhon remove kora item-ta ar dorkar nei, tokhon kono variable-e
 *          save na kore direct `friends.pop()` call korlei shesher item-ta
 *          delete hoye jay.
 *
 * Step-by-Step Trace:
 *  - Shuru-te `friends` = [ 'balam', 'kalam', 'salam', 'gelam', 'pailam' ]
 *  - 1st `friends.pop()` -> `'pailam'` remove holo!
 *                           Baki array: [ 'balam', 'kalam', 'salam', 'gelam' ]
 *  - 2nd `friends.pop()` -> `'gelam'` remove holo!
 *                           Baki array: [ 'balam', 'kalam', 'salam' ]
 */


const friends = ['balam', 'kalam', 'salam', 'gelam', 'pailam'];
// friends.push('khailam');
console.log(friends);         // Output: [ 'balam', 'kalam', 'salam', 'gelam', 'pailam' ]

friends.pop();
console.log(friends);         // Output: [ 'balam', 'kalam', 'salam', 'gelam' ]

friends.pop();
console.log(friends);         // Output: [ 'balam', 'kalam', 'salam' ]


/**
 * 2. SAVING REMOVED ELEMENTS (CAPTURE RETURN VALUE IN VARIABLE)
 * ----------------------------------------------------------------------------
 * Concept: Delete kora item-ta pore use korar dorkar hole `.pop()`-er samne
 *          ekta variable diye capture kore rakha hoy.
 *          (Note: Same array alada variable `friendsList`-e neya hoyeche
 *           jate `const friends` redeclare SyntaxError na ashe.)
 *
 * Step-by-Step Trace:
 *  - 1st `friendsList.pop()` -> `'pailam'` remove hoye `out1` box-e save holo!
 *  - 2nd `friendsList.pop()` -> `'gelam'` remove hoye `out2` box-e save holo!
 */

const friendsList = ['balam', 'kalam', 'salam', 'gelam', 'pailam'];

console.log("\n--- 2. Saving Removed Elements ---");
console.log(friendsList);     // Output: [ 'balam', 'kalam', 'salam', 'gelam', 'pailam' ]

const out1 = friendsList.pop();
console.log(friendsList);     // Output: [ 'balam', 'kalam', 'salam', 'gelam' ]

const out2 = friendsList.pop();
console.log(friendsList);     // Output: [ 'balam', 'kalam', 'salam' ]

console.log(out1, out2);      // Output: pailam gelam


/**
 * 3. REAL-WORLD SOFTWARE EXAMPLES (APPS & WEBSITES)
 * ----------------------------------------------------------------------------
 * A) Undo Feature (MS Word / VS Code / Photoshop — Ctrl + Z):
 *    - Tumi ja kaj koro shob ekta array-te (Stack: Last-In, First-Out)
 *      `.push()` hote thake. Jokhon `Ctrl + Z` chapo, tokhon `.pop()` diye
 *      shobar shesher kaj-ta ber kore undo kora hoy!
 *
 * B) Browser History Back Button:
 *    - Visit kora page-gulo array-te push hoy; "Back" button chaple last
 *      page-ta pop hoye ager page-e niye jay.
 */

const actionHistory = ['Typed Header', 'Added Image', 'Changed Font'];
const undoneAction = actionHistory.pop();

console.log("\n--- 3. Real-World Undo Example ---");
console.log("Undone Action     :", undoneAction);       // Output: Changed Font
console.log("Remaining Actions :", actionHistory);      // Output: [ 'Typed Header', 'Added Image' ]


/**
 * 4. COMMON TRAPS & EDGE CASES
 * ----------------------------------------------------------------------------
 * Trap A (Calling .pop() on an Empty Array):
 *  - Khali array-te `.pop()` chalale kono error dey na—return kore `undefined`
 *    ebong length `0`-i thake.
 *
 * Trap B (Passing an Argument to .pop()):
 *  - Onno programming language-er (jemon Python) moto `arr.pop(0)` dile
 *    JS specific index kate na! Argument ignore kore shesher item-tai remove
 *    kore dey.
 */

const emptyArr = [];
console.log("\n--- 4. Traps & Edge Cases ---");
console.log("Empty pop result  :", emptyArr.pop());     // Output: undefined

const nums = [10, 20, 30];
nums.pop(10);                                           // 10 ignore korbe, 30 katbe!
console.log("After nums.pop(10):", nums);               // Output: [ 10, 20 ]