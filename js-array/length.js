/**
 * ============================================================================
 *       JAVASCRIPT ARRAY LENGTH: ARRAY-TE KOYTA ITEM ACHE? (.length)
 * ============================================================================
 * Concept: Ekta array-r vitore mot koyta element (item) ache, sheta gonona
 *          korar jonno `.length` property use kora hoy.
 *
 * CRITICAL RULE (Property vs Function):
 *  - `.length` hocche ekta PROPERTY, kono function/method NOY!
 *  - Tai er sheshe kono bracket `()` boshbe na:
 *      Thik : `numbers.length`
 *      Vul  : `numbers.length()`  <-- TypeError dibe!
 *
 * Golden Notes:
 *  - Duplicate value thakleo `.length` prottek-ta item alada kore gone!
 *  - Khali array (`[]`)-er length hoy `0`.
 *  - `.length` shongkha (count) dey `1` theke gune; kintu array-r index
 *    shuru hoy `0` theke (next lesson-e aro details-e dekhbe).
 * ============================================================================
 */


/**
 * 1. VIDEO EXAMPLE: COUNTING NUMBERS (WITH DUPLICATES)
 * ----------------------------------------------------------------------------
 * Kheyal koro: Ei array-te `11`, `45`, `65`, `88` bar bar ache (`65` ache
 *              4 bar!). `.length` duplicate bad dey na—box-er vitore mot
 *              koyta item ache shobgulo gone!
 *
 * Manual Count Check:
 *   1, 5, 66, 11, 45, 65, 65, 88, 11, 45, 65, 65, 88, 15  --> Total = 14
 */

const numbers = [1, 5, 66, 11, 45, 65, 65, 88, 11, 45, 65, 65, 88, 15];
console.log("Total elements in numbers:", numbers.length);   // Output: 14


/**
 * 2. EMPTY ARRAY & DIRECT LENGTH CHECK
 * ----------------------------------------------------------------------------
 * Concept: Kono array ekdom khali thakle tar `.length` hoy `0`. Eita diye
 *          real project-e check kora hoy list-e kono data ache ki na!
 */

const emptyList = [];
console.log("Empty array length:", emptyList.length);        // Output: 0


/**
 * 3. REAL-WORLD SOFTWARE EXAMPLES (APPS & WEBSITES)
 * ----------------------------------------------------------------------------
 * A) Daraz / Foodpanda Cart Badge:
 *    - Shopping cart icon-er upore lal dag-e je choto number-ta (`3`) dekho,
 *      sheta `cartItems.length` theke ashe! Cart khali hole (`length === 0`)
 *      user-ke "Your cart is empty" dekhano hoy.
 *
 * B) Social Media Comments / Notifications:
 *    - Facebook post-e koyta comment hoyeche (`comments.length`) ba koyta
 *      unread notification ache (`notifications.length`).
 *
 * C) Conditional Statement-er Sathe Combine (Ager Module Recap!):
 *    - Minimum 1-ta item thakle "Checkout" button enable kora.
 */

const cartItems = ['T-Shirt', 'Panjabi', 'Watch'];

console.log("\n--- Real-World Cart Example ---");
console.log("Cart Badge Count:", cartItems.length);          // Output: 3

if (cartItems.length > 0) {
    console.log("Proceed to Checkout (" + cartItems.length + " items)");
}
else {
    console.log("Your cart is empty! Add some products.");
}


/**
 * 4. LENGTH vs LAST POSITION (NEXT LESSON PREVIEW)
 * ----------------------------------------------------------------------------
 * Pro Tip (Interview & Logic Builder):
 *  - JavaScript-e array count (length) shuru hoy `1` theke, kintu position
 *    (index) shuru hoy `0` theke.
 *  - Tai jekono array-r shesh item-er index hoy: `arrayName.length - 1`
 *
 * Example:
 *  - `friends` array-te 4-ta naam ache (`length = 4`).
 *  - Tara thake index `0`, `1`, `2`, `3`-te (shesh index = `4 - 1 = 3`).
 */

const friends = ['Abul', 'Babul', 'Cabul', 'Dabul'];
console.log("\n--- Length vs Last Index ---");
console.log("Total friends (length):", friends.length);      // Output: 4
console.log("Last index (length - 1):", friends.length - 1); // Output: 3


/**
 * 5. BONUS: STRING LENGTH & TRUNCATION GOTCHA
 * ----------------------------------------------------------------------------
 * A) String-eo `.length` kaj kore! (Password minimum 8 character check,
 *    SMS character limit count, etc. — space-o 1 character hishebe gona hoy).
 *
 * B) Gotcha (Mutating Array Length):
 *    - `array.length`-e choto kono number assign kore dile array-r pichoner
 *      item-gulo kete jay (delete hoye jay)!
 */

const password = 'myPassword1';
console.log("\n--- Bonus String Length ---");
console.log("Password characters:", password.length);        // Output: 11

if (password.length >= 8) {
    console.log("Strong password length!");
}
else {
    console.log("Password must be at least 8 characters.");
}

// Gotcha Demo:
const sampleItems = [10, 20, 30, 40];
sampleItems.length = 2;                                      // Shudhu prothom 2-ta thakbe!
console.log("After setting length = 2:", sampleItems);       // Output: [10, 20]