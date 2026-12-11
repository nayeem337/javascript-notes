/**
 * ============================================================================
 *        JAVASCRIPT MATHEMATICAL SHORTHAND OPERATORS (+=, -=, *=, /=, %=)
 * ============================================================================
 * Concept: Jokhon kono ekta variable-er ager man-er sathei kichu jog, biyog,
 *          gun ba vag kore oi ek e variable-e abar save korte hoy, tokhon
 *          variable-er naam duibar na likhe Shorthand Operator use kora hoy.
 *
 * Why Shorthand?
 *  - Long way : `price = price + 10;`  (Ek e naam duibar likhte hocche)
 *  - Shorthand: `price += 10;`         (Choto, clean ar professional!)
 *
 * GOLDEN SYNTAX RULE:
 *  - Operator (`+`, `-`, `*`, `/`, `%`) SOB SOMOY age boshbe, ar `=` pore!
 *    ✅ RIGHT: `price += 10;`
 *    ❌ WRONG: `price =+ 10;` (Eta +10 assign kore dibe, jog korbe na!)
 * ============================================================================
 */


/**
 * 1. ADDITION SHORTHAND (+=) -> Ager Man-er Sathe Jog Kora
 * ----------------------------------------------------------------------------
 * Meaning: `price += 10` mane hocche `price = price + 10`
 *
 * Real-World Examples:
 *  - Mobile Banking (bKash / Nagad): Tomar wallet-e 35 taka chilo (`var price = 35;`).
 *    Tumi aro 10 taka cash-in korle -> `price += 10;` (Notun balance: 45 taka).
 *  - Delivery Charge Add: Cart-er dam 35 taka, delivery charge 10 taka jog holo.
 */

var price = 35;
// price = price + 10;     // Puraton / Lomba niyom
price += 10;               // Shorthand niyom (35 + 10 = 45)
console.log("Updated Price:", price);          // Output: 45


/**
 * 2. SUBTRACTION SHORTHAND (-=) -> Ager Man Theke Biyog Kora
 * ----------------------------------------------------------------------------
 * Meaning: `fridge -= 1000` mane hocche `fridge = fridge - 1000`
 *
 * Real-World Examples:
 *  - Eid / Flash Sale Discount: Ekta fridge-er dam 35,000 taka (`var fridge = 35000;`).
 *    Promo code apply koray 1,000 taka discount dilo -> `fridge -= 1000;` (34,000 taka).
 *  - Game Health (HP): Player-er health 100 chilo, guli lagay 20 komlo (`hp -= 20;`).
 */

var fridge = 35000;
// fridge = fridge - 1000; // Puraton / Lomba niyom
fridge -= 1000;            // Shorthand niyom (35000 - 1000 = 34000)
console.log("Discounted Fridge Price:", fridge); // Output: 34000


/**
 * 3. MULTIPLICATION SHORTHAND (*=) -> Ager Man-ke Gun Kora
 * ----------------------------------------------------------------------------
 * Meaning: `orangePrice *= 3` mane hocche `orangePrice = orangePrice * 3`
 *
 * Real-World Examples:
 *  - Quantity Multiplier: 1 kg komolar dam 30 taka (`var orangePrice = 30;`).
 *    Customer 3 kg kinle total dam hobe -> `orangePrice *= 3;` (90 taka).
 *  - Gaming Power-Up: Player "2x Score Booster" paile tar score double hoy (`score *= 2;`).
 */

var orangePrice = 30;
// orangePrice = orangePrice * 3; // Puraton / Lomba niyom
orangePrice *= 3;                 // Shorthand niyom (30 * 3 = 90)
console.log("3kg Orange Price:", orangePrice);   // Output: 90


/**
 * 4. DIVISION (/=) & MODULUS (%=) SHORTHAND (Completing the Set)
 * ----------------------------------------------------------------------------
 * A) Division Shorthand (/=):
 *    - `bill /= 4` mane `bill = bill / 4`
 *    - Real-World: Restaurant-e 1200 taka bill ashche (`var bill = 1200;`).
 *      4 jon bondhu soman vabe vag korle protteker bhag -> `bill /= 4;` (300 taka).
 *
 * B) Modulus Shorthand (%=):
 *    - `chocolates %= 3` mane `chocolates = chocolates % 3`
 *    - Real-World: 10-ta chocolate 3 jon-ke soman vabe deyar por jar kache
 *      baki oboshishto thaklo (`10 % 3 = 1`), shetai variable-e save thaklo.
 */

var restaurantBill = 1200;
restaurantBill /= 4;       // 1200 / 4 = 300
console.log("Per Person Bill:", restaurantBill); // Output: 300

var chocolates = 10;
chocolates %= 3;           // 10 % 3 = 1 (Vagshesh)
console.log("Leftover Chocolates:", chocolates); // Output: 1


/**
 * 5. BONUS ULTRA-SHORTHAND: INCREMENT (++) & DECREMENT (--)
 * ----------------------------------------------------------------------------
 * Concept: Shudhu `1` jog ba `1` biyog korte chaile `+= 1` er cheyeo choto
 *          shortcut ache: `++` (1 barano) ar `--` (1 komano).
 *
 * Real-World Example (Daraz / Foodpanda Cart '+' and '-' Button):
 *  - Cart-e product quantity 1 ache (`var qty = 1;`).
 *  - User `+` button-e click korle -> `qty++;` (Quantity hoye jabe 2).
 *  - User `-` button-e click korle -> `qty--;` (Quantity abar 1 hoye jabe).
 */

var cartQty = 1;
cartQty++;                 // Same as: cartQty += 1  or  cartQty = cartQty + 1
console.log("After + click:", cartQty);          // Output: 2

cartQty--;                 // Same as: cartQty -= 1  or  cartQty = cartQty - 1
console.log("After - click:", cartQty);          // Output: 1