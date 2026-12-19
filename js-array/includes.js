/**
 * ============================================================================
 *    JAVASCRIPT ARRAY .includes(): ARRAY-TE KONO ELEMENT ACHE KI NA?
 * ============================================================================
 * Concept: Ekta array-er vitore kono nirdishto element (item) ache ki na,
 *          sheta check korar shobcheye shoja ar clean upay hocche `.includes()`.
 *
 * Key Rules:
 *  - Return Value: Shob somoy Boolean (`true` othoba `false`) return kore.
 *      - Item paoa gele   --> `true`
 *      - Item na paoa gele --> `false`
 *  - Original array poriborton (mutate) kore na.
 *  - Case-Sensitive: `'salam'` ar `'Salam'` duita alada value hishebe dhore!
 *  - Strict Match (Value + Data Type): Number `20` ar String `'20'` ek noy.
 *
 * Syntax:
 *   arrayName.includes(searchElement)
 *   arrayName.includes(searchElement, fromIndex)  // optional start position
 * ============================================================================
 */


/**
 * 1. VIDEO EXAMPLE: CHECKING PRESENCE & USING WITH if-else
 * ----------------------------------------------------------------------------
 * Step-by-Step Trace:
 *  - `friends.includes('gelam')`   -> `'gelam'` array-te ache  -> `true`
 *  - `friends.includes('khailam')` -> `'khailam'` array-te nei -> `false`
 *  - Jehetu `.includes()` direct `true`/`false` dey, tai etake sorasori
 *    `if (...)` condition-er vitore boshano jay!
 */

const friends = ['balam', 'kalam', 'salam', 'gelam', 'pailam'];

console.log(friends.includes('gelam'));          // Output: true
console.log(friends.includes('khailam'));        // Output: false

if (friends.includes('salam')) {
    console.log('party');                        // Output: party
}
else {
    console.log('no food. we are fasting');
}


/**
 * 2. REAL-WORLD SOFTWARE EXAMPLES (APPS & WEBSITES)
 * ----------------------------------------------------------------------------
 * A) Role-Based Access Control (Admin / Editor Dashboard):
 *    - User-er role allowed list-e ache ki na check kore page access deya.
 *
 * B) Duplicate Item Check (Wishlist / Tag / Blocked List):
 *    - `!` (Logical NOT) er sathe combine kore check kora—item age theke
 *      list-e na thakle tobei `.push()` koro, na hole duplicate hoye jabe!
 */

console.log("\n--- 2. Real-World Examples ---");

// Example A: Permission check
const allowedRoles = ['admin', 'editor', 'moderator'];
const currentUserRole = 'viewer';

if (allowedRoles.includes(currentUserRole)) {
    console.log("Access Granted: Dashboard open korte parbe.");
}
else {
    console.log("Access Denied: Permission nai.");          // Output: Access Denied: Permission nai.
}

// Example B: Duplicate prevent (with Logical NOT `!`)
const wishlist = ['Laptop', 'Mouse', 'Keyboard'];
const itemToAdd = 'Mouse';

if (!wishlist.includes(itemToAdd)) {
    wishlist.push(itemToAdd);
    console.log(itemToAdd, "wishlist-e add hoyeche.");
}
else {
    console.log(itemToAdd, "already wishlist-e ache!");     // Output: Mouse already wishlist-e ache!
}


/**
 * 3. COMMON TRAPS, fromIndex & INTERVIEW NOTES
 * ----------------------------------------------------------------------------
 * Trap A (Case-Sensitive):
 *  - `'salam'` ache, kintu `'Salam'` check korle `false` ashbe!
 *
 * Trap B (Exact Element Match — Not Partial):
 *  - String-er `.includes()` er moto `'bal'` dile `'balam'` match korbe na;
 *    array-te puro item-ta hube-hu milte hobe.
 *
 * Trap C (Data Type Matters):
 *  - `scores` array-te `20` (Number) ache, tai `'20'` (String) dile `false`.
 *
 * Extra Feature (Optional 2nd Parameter: `fromIndex`):
 *  - Kon index theke search shuru korbe ta bole deya jay.
 *  - Negative index dile shesh theke count kore (`-1` mane last item).
 *
 * Interview Tip (`includes` vs `indexOf` with `NaN`):
 *  - `.includes(NaN)` sothik vabe `true` return kore, kintu puraton
 *    `.indexOf(NaN)` always `-1` return korto!
 */

console.log("\n--- 3. Traps & Extra Features ---");

console.log("Case-sensitive ('Salam') :", friends.includes('Salam'));     // Output: false
console.log("Partial match ('bal')    :", friends.includes('bal'));       // Output: false

const scores = [10, 20, 30];
console.log("Type mismatch ('20')     :", scores.includes('20'));         // Output: false
console.log("Correct type (20)        :", scores.includes(20));           // Output: true

console.log("fromIndex 1 ('balam')    :", friends.includes('balam', 1));  // Output: false (index 0 skipped)
console.log("fromIndex -1 ('pailam')  :", friends.includes('pailam', -1));// Output: true

const withNaN = [1, NaN, 3];
console.log("NaN check with includes  :", withNaN.includes(NaN));         // Output: true