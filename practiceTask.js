/**
 * ============================================================================
 *       MODULE SUMMARY & PRACTICE TASKS (null, isNaN, toFixed & Problems)
 * ============================================================================
 * Note: Ei file-e Module-er summary concepts (`null` vs `undefined`, `toFixed`,
 *       `isNaN`, shorthand recap) ebong 4-ta Practice Problem-er step-by-step
 *       executable solution real-world example shoho deya holo.
 * ============================================================================
 */


/**
 * ============================================================================
 * PART 1: MODULE SUMMARY CONCEPTS
 * ============================================================================
 */

/**
 * 1. THE 5 CORE DATA TYPES: string, number, boolean, undefined, null
 * ----------------------------------------------------------------------------
 * Amra age 4-ta dekhechi, ekhon 5th important type-ta hocche `null`:
 *
 *  - undefined : Box banano hoyeche (`var coupon;`), kintu vitore kichu rakha
 *                hoyni—JS nije theke `undefined` diye rekheche.
 *  - null      : Programmer icchakrito vabe (intentionally) box-ta khali
 *                rekheche (`var selectedCoupon = null;`), mane "ekhono kono
 *                value nei, pore ashbe".
 *
 * Real-World Example:
 *  - E-Commerce Checkout: User ekhono kono promo code apply koreni, tai
 *    `var appliedPromo = null;`. Promo apply korle sheta `'EID50'` hobe, ar
 *    user promo remove kore dile abar `appliedPromo = null;` kore deya hoy.
 *
 * Classic JS Interview Bug:
 *  - `typeof null` run korle JS `'object'` dekhay! Eta 1995 saler JS-er ekta
 *    purano bug, ja purano website jate venge na jay tai ekhono thik kora hoyni.
 */

var appliedPromo = null;
console.log("Applied Promo:", appliedPromo);      // Output: null
console.log("typeof null:", typeof appliedPromo); // Output: object (JS quirk)


/**
 * 2. JAVASCRIPT NUMBER METHODS: toFixed() & isNaN()
 * ----------------------------------------------------------------------------
 * A) .toFixed(n):
 *    - Dosomik-er por koto ghor porjonto rakhbo ta fix kore (round kore dey).
 *    - `4.56789.toFixed(2)` -> 3rd digit `7` (5 ba tar beshi) howay `6`-ke
 *      bariye `'4.57'` (String) return kore.
 *
 * B) isNaN(value) -> "Is Not a Number?" (Eta ki Number NOY?):
 *    - Proshno-ta ulto vabe chinta korbe:
 *      * Value-ta jodi VALID NUMBER hoy       -> `false` (Mane: Number noy kothata mittha)
 *      * Value-ta jodi INVALID / NaN hoy     -> `true`  (Mane: Ha, eta sotti-i number na!)
 *    - Secret Rule: `isNaN()` check korar age string-er vitore pure number
 *      thakle (`'9'`, `'11'`) shetake automatic Number-e convert kore ney!
 *
 * Real-World Example (Form Input Validation):
 *  - Banking App-e "Transfer Amount" box-e user `'500'` likhle `isNaN('500')`
 *    -> `false` (valid number, taka pathano jabe). Kintu `'five hundred'`
 *    likhle `isNaN('five hundred')` -> `true` (error message dekhabe!).
 */

var num = 4.56789;
console.log("toFixed(2):", num.toFixed(2));         // Output: '4.57' (String)

const check1 = isNaN(9);
console.log("isNaN(9):", check1);                   // Output: false (9 valid number)

const check2 = isNaN(4 - 'hello');                  // 4 - 'hello' = NaN
console.log("isNaN(4 - 'hello'):", check2);         // Output: true (Eta NaN)


/**
 * 3. ARITHMETIC OPERATION SHORTHAND RECAP TABLE
 * ----------------------------------------------------------------------------
 *   Operator | Example   | Equivalent Expression | Real-World Use Case
 *   ---------|-----------|-----------------------|----------------------------
 *      =     | m = 10    | m = 10                | Initial wallet balance
 *      +=    | m += 10   | m = m + 10            | Cash-in / Bonus add
 *      -=    | m -= 10   | m = m - 10            | Discount / Expense deduct
 *      *=    | m *= 10   | m = m * 10            | Quantity * Unit price
 *      /=    | m /= 10   | m = m / 10            | Split bill among friends
 *      %=    | m %= 10   | m = m % 10            | Remaining items after split
 * ----------------------------------------------------------------------------
 */


/**
 * ============================================================================
 * PART 2: PRACTICE PROBLEMS (STEP-BY-STEP SOLUTIONS)
 * ============================================================================
 */

/**
 * PRACTICE PROBLEM 1: Supermarket Change Calculator
 * ----------------------------------------------------------------------------
 * Scenario : Tumi supermarket-e 1000 taka niye geche. 1 kg orange ar 1 kg
 *            apple kinle total khoroch holo 700 taka. Dokandar tomake koto
 *            taka ferot dibe?
 * Input    : totalTaka = 1000, totalCost = 700
 * Output   : 300
 */

var totalTaka = 1000;
var orangeAndAppleCost = 700;
var returnMoney = totalTaka - orangeAndAppleCost;

console.log("Problem 1 Output (Return Money):", returnMoney); // Output: 300


/**
 * PRACTICE PROBLEM 2: Student Average Marks (2 Decimal Places)
 * ----------------------------------------------------------------------------
 * Scenario : Ekjon student-er 5-ta subject-er marks deya ache:
 *            Mathematics (75.25), Biology (65), Chemistry (80), Physics (35.45),
 *            Bangla (99.50). Gor (Average) ber kore dosomik-er por 2 ghor
 *            porjonto dekhao.
 * Input    : 75.25, 65, 80, 35.45, 99.50
 * Output   : 71.04
 */

var mathMarks = 75.25;
var biologyMarks = 65;
var chemistryMarks = 80;
var physicsMarks = 35.45;
var banglaMarks = 99.50;

var totalMarks = mathMarks + biologyMarks + chemistryMarks + physicsMarks + banglaMarks;
var averageMarks = totalMarks / 5;                   // 355.20 / 5 = 71.04
var formattedAverage = averageMarks.toFixed(2);      // '71.04' (String)

console.log("Problem 2 Output (Average):", formattedAverage); // Output: 71.04


/**
 * PRACTICE PROBLEM 3: Remainder Finder (Modulus Operator)
 * ----------------------------------------------------------------------------
 * Scenario : Ekta number (119) deya ache. Etake 5 diye vag korle vagshesh
 *            (remainder) koto thakbe ta ber koro.
 * Math     : 5 * 23 = 115 -> 119 - 115 = 4 (Remainder)
 * Input    : 119
 * Output   : 4
 */

var givenNumber = 119;
var remainderResult = givenNumber % 5;

console.log("Problem 3 Output (Remainder):", remainderResult); // Output: 4


/**
 * PRACTICE PROBLEM 4: Predict & Explain the Output of isNaN()
 * ----------------------------------------------------------------------------
 * Question 1: const a = isNaN('11');
 *  -> Output: false
 *  -> Explanation: `'11'` quotation-er vitore thakleo er vitore shudhu valid
 *     numeric digit ache. `isNaN()` function-ta check korar age `'11'`-ke
 *     automatic Number `11`-e convert kore ney. Jehetu `11` ekta valid number,
 *     tai "eta number noy" (`isNaN`) kothata mittha (`false`)!
 *
 * Question 2: const a = isNaN(2 - 10);
 *  -> Output: false
 *  -> Explanation: Prothome bracket-er vitorer biyog `2 - 10` kaj korbe, jar
 *     man `-8`. Negative shongkha holeo `-8` ekta valid Number! Tai `isNaN(-8)`
 *     return korbe `false`.
 */

const a1 = isNaN('11');
const a2 = isNaN(2 - 10);

console.log("Problem 4 (1) Output:", a1);           // Output: false
console.log("Problem 4 (2) Output:", a2);           // Output: false