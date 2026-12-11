/**
 * ============================================================================
 *             JAVASCRIPT ARITHMETIC OPERATORS (MATH OPERATIONS)
 * ============================================================================
 * Concept: Programming-e jog, biyog, gun, vag, power ar vagshesh ber korar
 *          jonno je symbol-gulo use hoy, seguloke 'Arithmetic Operators' bole.
 *
 * Overview Table:
 *   (+)  -> Addition (Jog)
 *   (-)  -> Subtraction (Biyog)
 *   (*)  -> Multiplication (Gun)
 *   (/)  -> Division (Vag)
 *   (%)  -> Modulus / Remainder (Vagshesh)
 *   (**) -> Exponentiation / Power (ES2016)
 * ============================================================================
 */

var onionPrice = 20;
var eggPrice = 10;


/**
 * 1. ADDITION OPERATOR (+) -> Jog Kora
 * ----------------------------------------------------------------------------
 * Concept: Duita ba tar beshi value-ke ekshathe jog kore total ber kore.
 *
 * Real-World Example (Super Shop / E-Commerce Cart):
 *  - Tumi bazar theke 20 takar peyaj (`onionPrice`) ar 10 takar dim
 *    (`eggPrice`) kinle. Cash counter-e total bill jog kore dekhano hocche.
 */

var totalPrice = onionPrice + eggPrice;
console.log("Total Price:", totalPrice);          // Output: 30


/**
 * 2. SUBTRACTION OPERATOR (-) -> Biyog / Parthikkyo Ber Kora
 * ----------------------------------------------------------------------------
 * Concept: Ekta value theke arekta value bad deya.
 *
 * Real-World Example:
 *  - Price Comparison : Peyaj ar dimer damer parthikkyo koto? (20 - 10 = 10 taka).
 *  - Wallet / Discount: Tomar kache 500 taka ache, 120 takar food order korle
 *                       baki balance thakbe `500 - 120 = 380` taka.
 */

var priceDifference = onionPrice - eggPrice;
console.log("Price Difference:", priceDifference); // Output: 10


/**
 * 3. MULTIPLICATION OPERATOR (*) -> Gun Kora
 * ----------------------------------------------------------------------------
 * CRITICAL SYNTAX RULE:
 *  - Khata-kolome amra guner jonno `x` likhi, kintu JavaScript-e `x` likhle
 *    SyntaxError dibe! JS-e gun korar jonno Asterisk / Star (`*`) dite hoy.
 *
 * Real-World Example:
 *  - Bulk Order: 1 kg peyaj-er dam 20 taka (`onionPrice`), tumi 10 kg kinle
 *                total dam hobe `20 * 10 = 200` taka.
 */

var quantity = 10;
var totalOnionCost = onionPrice * quantity;
console.log("10kg Onion Cost:", totalOnionCost);   // Output: 200


/**
 * 4. DIVISION OPERATOR (/) -> Vag Kora
 * ----------------------------------------------------------------------------
 * CRITICAL SYNTAX RULE:
 *  - Keyboard-e `÷` chinho nei, tai JS-e vag korar jonno Forward Slash (`/`)
 *    use kora hoy.
 *
 * Real-World Example:
 *  - Budget Calculation: Tomar kache 20 taka ache (`onionPrice`), ar 1 ta dimer
 *                        dam 10 taka (`eggPrice`). Tahole 20 taka diye tumi
 *                        `20 / 10 = 2` ta dim kinte parbe!
 */

var affordableEggs = onionPrice / eggPrice;
console.log("Eggs you can buy:", affordableEggs);  // Output: 2


/**
 * 5. MODULUS OPERATOR (%) -> Vagshesh (Remainder) Ber Kora
 * ----------------------------------------------------------------------------
 * Concept: Vag korar por je shongkha-ta oboshishto (baki) thake, (%) operator
 *          shudhu shei VAGSHESH-tai return kore (vagfol na!).
 *
 * Math Breakdown (5 % 2):
 *  - 5 ke 2 diye vag korle: 2 dugune 4 (2 * 2 = 4), baki thake `1`.
 *  - Tai `5 % 2` er output hobe `1`!
 *
 * Real-World Examples:
 *  - Chocolate Share : 5-ta chocolate 2 jon bondhu-ke soman vabe dile 2-ta kore
 *                      pabe, ar 1-ta chocolate (`5 % 2 = 1`) baki theke jabe.
 *  - Odd / Even Check: Jekono number ke `% 2` korle 0 ashle Even (Jor), ar
 *                      1 ashle Odd (Bijor).
 *  - Digital Clock   : 125 second mane koto minute koto second?
 *                      `125 % 60 = 5` second baki thake (2 min 5 sec).
 */

var num1 = 5;
var num2 = 2;
var remainder = num1 % num2;
console.log("Remainder (5 % 2):", remainder);      // Output: 1


/**
 * 6. EXPONENTIATION OPERATOR (**) -> Power / Square / Cube (ES2016)
 * ----------------------------------------------------------------------------
 * Concept: Kono shongkhar upore Power boshano (Jemon: $5^2$ ba $2^3$).
 *          `5 ** 2` mane 5 ke 2 bar gun kora (`5 * 5 = 25`).
 *          `2 ** 3` mane 2 ke 3 bar gun kora (`2 * 2 * 2 = 8`).
 *
 * Real-World Examples:
 *  - Land / Room Area : Ekta borgakar (square) room-er ek pasher doirgho
 *                       12 feet hole, total area = `12 ** 2` = 144 sq. ft.
 *  - Finance / Bank   : Compound interest (chakrabriddhi shud) hisab korte
 *                       power formula `(1 + rate) ** years` use hoy.
 */

var base = 5;
var power = 2;
var squaredResult = base ** power;
console.log("5 to the power 2:", squaredResult);   // Output: 25