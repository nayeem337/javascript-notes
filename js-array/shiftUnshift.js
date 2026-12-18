/**
 * ============================================================================
 *    JAVASCRIPT ARRAY .shift() & .unshift(): SHURU (FRONT)-E KAJ KORA
 * ============================================================================
 * Concept: `.push()` ar `.pop()` kaj kore array-er ekdom SHESHE (right side).
 *          Ar `.shift()` ebong `.unshift()` kaj kore array-er ekdom SHURU-TE
 *          (left side / index [0])-te!
 *
 *   - `.shift()`   --> Shuru (index 0) theke 1st item REMOVE kore (pop-er moto).
 *   - `.unshift()` --> Shuru (index 0)-te notun item ADD kore (push-er moto).
 *
 * Easy Trick to Remember (Name-er Size Dekho):
 *   - Choto naam  (`pop`, `shift`)     --> Item REMOVE kore (length choto hoy!)
 *   - Boro naam   (`push`, `unshift`)  --> Item ADD kore    (length boro hoy!)
 *
 * 4-Method Quick Cheat Sheet:
 *   -------------------------------------------------------------------------
 *   | Method     | Position      | Action | Return Value                    |
 *   |------------|---------------|--------|---------------------------------|
 *   | .push()    | End (Shesh)   | Add    | New array length (number)       |
 *   | .pop()     | End (Shesh)   | Remove | Removed last element            |
 *   | .unshift() | Start (Shuru) | Add    | New array length (number)       |
 *   | .shift()   | Start (Shuru) | Remove | Removed first element           |
 *   -------------------------------------------------------------------------
 * ============================================================================
 */


/**
 * 1. VIDEO EXAMPLE: REMOVING FROM FRONT & ADDING TO FRONT
 * ----------------------------------------------------------------------------
 * Step-by-Step Trace:
 *  - Shuru-te `friends` = [ 'balam', 'kalam', 'salam', 'gelam', 'pailam' ]
 *  - `friends.shift()`  -> Prothom item `'balam'` remove hoye gelo! Baki shobai
 *                          1 ghor bam dike sore elo (`'kalam'` ekhon index 0).
 *  - `friends.unshift('ghumailam')` -> Shuru-te `'ghumailam'` add holo! Baki
 *                                      shobai 1 ghor dan dike sore gelo.
 */

const friends = ['balam', 'kalam', 'salam', 'gelam', 'pailam'];
console.log("Initial      :", friends);
// Output: [ 'balam', 'kalam', 'salam', 'gelam', 'pailam' ]

friends.shift();
console.log("After shift  :", friends);
// Output: [ 'kalam', 'salam', 'gelam', 'pailam' ]

friends.unshift('ghumailam');
console.log("After unshift:", friends);
// Output: [ 'ghumailam', 'kalam', 'salam', 'gelam', 'pailam' ]


/**
 * 2. RETURN VALUES & ADDING MULTIPLE ITEMS WITH .unshift()
 * ----------------------------------------------------------------------------
 * - `.shift()` return kore -> remove hoye jaoa 1st element-ta (khali hole `undefined`).
 * - `.unshift()` return kore -> array-er NOTUN `.length` (number).
 * - Ekshathe comma `,` diye multiple item unshift korle je serial-e dibe,
 *   thik shei serial-ei index `0`, `1`...-e boshe jabe!
 */

const queue = ['User1', 'User2', 'User3'];
const removedFirst = queue.shift();
const updatedLength = queue.unshift('VIP1', 'VIP2');

console.log("\n--- Return Values & Multi-Unshift ---");
console.log("Removed First :", removedFirst);           // Output: User1
console.log("Updated Queue :", queue);                  // Output: [ 'VIP1', 'VIP2', 'User2', 'User3' ]
console.log("New Length    :", updatedLength);          // Output: 4


/**
 * 3. REAL-WORLD SOFTWARE EXAMPLES (APPS & WEBSITES)
 * ----------------------------------------------------------------------------
 * A) Bank / Hospital / Customer Support Queue (First-In, First-Out):
 *    - Line-e je prothome esheche (index 0), take age serve kore `.shift()`
 *      diye line theke ber kora hoy.
 *
 * B) Facebook / Mobile Notification Feed:
 *    - Ekdom notun notification-ta purano gulo-r upore (array-r shuru-te)
 *      `.unshift()` kore dekhano hoy jate user age latest update-ta dekhe.
 */



const notifications = ['Karim liked your photo', 'Sadia sent a request'];
notifications.unshift('New login alert!');

console.log("\n--- Real-World Notification Feed ---");
console.log("Latest First:", notifications);
// Output: [ 'New login alert!', 'Karim liked your photo', 'Sadia sent a request' ]



/**
 * 4. PERFORMANCE & EDGE-CASE NOTE (INTERVIEW TIP!)
 * ----------------------------------------------------------------------------
 * - `.push()` ar `.pop()` generally faster—karon tara shudhu array-r sheshe
 *   touch kore, baki item-gulor index change korte hoy na.
 * - `.shift()` ar `.unshift()` boro array-te ektu slow hote pare, karon
 *   prothom item bad dile ba add korle array-r baki shob item-er index notun
 *   kore re-assign (shift) korte hoy!
 * - Empty array-te `.shift()` call korle error charai `undefined` return kore.
 */

const emptyQueue = [];
console.log("\nEmpty shift result:", emptyQueue.shift()); // Output: undefined