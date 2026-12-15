/**
 * TERNARY --> three parts
 *
 *   ?    :
 *
 * condition ? do something when true : do something when false
 */


/**
 * ============================================================================
 *       JAVASCRIPT TERNARY OPERATOR (1-LINE SHORTCUT FOR if-else)
 * ============================================================================
 * Concept: 'Ternary' shobdo-ti esheche 'Three' (3) theke—karon ei operator-er
 *          3-ta ongsho (parts) thake. Jokhon kono choto `if-else` condition
 *          6 line-e na likhe matro 1 line-e smartly likhte hoy, tokhon
 *          Ternary Operator use kora hoy.
 *
 * Visual Breakdown (The 3 Parts):
 *
 *      age >= 18      ?      'Vote Dio'      :      'Ghumai thako'
 *     -----------          --------------         ----------------
 *      (Part 1)               (Part 2)                (Part 3)
 *      Condition           True hole eta           False hole eta
 *
 * Trick to Remember (`?` ar `:`):
 *  - `?` (Question Mark) mane JS proshno korche: "Condition-ta ki SOTTI?"
 *    -> Sotti (true) hole `?`-er thik porer kajta korbe!
 *  - `:` (Colon) mane "Noyto / Ta na hole" (`else`)!
 *    -> Mittha (false) hole `:`-er porer kajta korbe!
 * ============================================================================
 */


/**
 * 1. BASIC TERNARY: DIRECT ACTION (if-else vs Ternary)
 * ----------------------------------------------------------------------------
 * Scenario: Voter ID / NID card check. Boyosh 18 ba tar beshi hole vote dite
 *           parbe, na hole ghumabe.
 */

const age = 12;

// --- Puraton Lomba Niyom (Normal if-else: 6 Lines) ---
// if (age >= 18) {
//     console.log('You can vote.');
// }
// else {
//     console.log('Ghumai thako');
// }

// --- Smart 1-Line Ternary Shortcut ---
age >= 18 ? console.log('Vote Dio') : console.log('Ghumai thako'); // Output: Ghumai thako


/**
 * 2. ASSIGNING VARIABLE VALUE WITH TERNARY (MOST COMMON REAL-WORLD USE!)
 * ----------------------------------------------------------------------------
 * Concept: Real software development-e `console.log()` korar cheyeo beshi
 *          Ternary use hoy ekta variable-er vitore condition onujayi VALUE
 *          save korar jonno!
 *
 * Scenario (Leader / VIP Discount Logic):
 *  - Regular ticket/food price `500` taka (`let price = 500;`).
 *  - Jodi customer elakar Leader hoy (`isLeader === true`), tahole tar jonno
 *    khabar ekdom FREE (`price = 0`)!
 *  - Ar Leader na hole (`false`), tar kach theke aro 100 taka beshi neya hobe
 *    (`price = price + 100` -> `600` taka)!
 *
 * Notice the Syntax:
 *  - `price =` bam pashe ekbar likhe dan pashe Ternary boshano hoyeche:
 *    `price = isLeader === true ? 0 : price + 100;`
 */

let price = 500;
const isLeader = false;

// --- Puraton Niyom (Normal if-else) ---
// if (isLeader === true) {
//     price = 0;
// }
// else {
//     price = price + 100;
// }

// --- Smart Ternary Assignment ---
price = isLeader === true ? 0 : price + 100;
console.log("Final Price:", price);              // Output: 600 (Jehetu isLeader = false)

// PRO TIP (Boolean Shorthand):
// `isLeader === true` na likhe shudhu `isLeader` likhleo ek e kaj korbe!
// Example: `price = isLeader ? 0 : price + 100;`


/**
 * 3. SEMI-ADVANCED: NESTED TERNARY (SCARY LINE-TA SOJA KORE BUJHI)
 * ----------------------------------------------------------------------------
 * Scenario (VIP Leader + High Bill Logic):
 *  - Prothome check korbe: She ki Leader (`isLeader === true`)?
 *    1) Jodi Leader HOY (`true`), tahole vitore giye abar check korbe:
 *       Bill ki 1000 takar beshi (`price > 1000`)?
 *       - 1000-er beshi hole 50% discount (`price / 2`).
 *       - 1000 ba tar kom hole ekdom FREE (`0`).
 *    2) Jodi Leader NA HOY (`false`), tahole regular price-er sathe aro
 *       1000 taka jog hobe (`price + 1000`)!
 *
 * How to Read the 1-Line Nested Ternary (Bracket diye vag kore poro!):
 *
 *   price = (isLeader === true) ? (price > 1000 ? price / 2 : 0) : (price + 1000);
 *           -------------------   ------------------------------   --------------
 *              Main Condition         If Leader (Nested Ternary)      If Not Leader
 *
 * Clean Code Advice:
 *  - Nested Ternary dekhte smart lagleo team project-e porte koshto hoy.
 *    Tai real job-e nested condition thakle normal `if-else` lekha-i best!
 */

price = 1500;
const isVipLeader = true;

// --- Normal Nested if-else (Readable & Recommended) ---
// if (isVipLeader === true) {
//     if (price > 1000) {
//         price = price / 2;
//     }
//     else {
//         price = 0;
//     }
// }
// else {
//     price = price + 1000;
// }

// --- Same Logic in Nested Ternary ---
price = isVipLeader === true ? price > 1000 ? price / 2 : 0 : price + 1000;
console.log("VIP Leader Price:", price);         // Output: 750 (1500 / 2)


/**
 * 4. BONUS REAL-WORLD SOFTWARE EXAMPLES (REACT / FRONTEND / E-COMMERCE)
 * ----------------------------------------------------------------------------
 * React-er HTML/JSX-er vitore `if-else` likha jay na, tai shob developer-ra
 * UI change korar jonno Ternary Operator use kore!
 */

// Example A: E-Commerce Stock Status Badge
const stockCount = 0;
const stockMessage = stockCount > 0 ? "In Stock - Order Now" : "Out of Stock";
console.log("Product Status:", stockMessage);    // Output: Out of Stock

// Example B: Daraz / Foodpanda Delivery Charge
const cartTotal = 650;
const deliveryCharge = cartTotal >= 500 ? 0 : 60;
console.log("Delivery Fee:", deliveryCharge);    // Output: 0

// Example C: Website Dark Mode / Light Mode Theme
const isDarkMode = true;
const backgroundColor = isDarkMode ? "#121212" : "#FFFFFF";
console.log("Applied Theme Color:", backgroundColor); // Output: #121212