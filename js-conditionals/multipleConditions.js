/**
 * ============================================================================
 *     JAVASCRIPT MULTIPLE & COMPLEX CONDITIONS (&&, ||, AND GROUPING)
 * ============================================================================
 * Concept: Real life-e ekta matro shorto dekhe khub kom decision neya hoy.
 *          Ekshathe 2-ta, 3-ta, ba tar beshi condition check korar jonno amra
 *          `if` er vitore Logical AND (`&&`) ebong Logical OR (`||`) use kori.
 *
 * Quick Recap:
 *  - `&&` (AND) : SHOBGULO condition `true` hote hobe (1-ta false holei false).
 *  - `||` (OR)  : JEKONO EKTA condition `true` holei cholbe.
 *  - `( )`      : Complex condition-e kon part-er kaj age hobe ta group kore.
 * ============================================================================
 */

const salary = 25000;
const isBCS = true;
const height = 61;
const hasCar = false;


/**
 * 1. SINGLE CONDITION RECAP (Ekta Shorto)
 * ----------------------------------------------------------------------------
 * Scenario: Shudhu salary 20,000-er beshi ki na check kora hocche.
 *           Jehetu `salary` (25000) > 20000 sotti (`true`), tai `if` cholbe.
 */

if (salary > 20000) {
    console.log('1. Su----patro');                       // Output: Su----patro
}
else {
    console.log('1. onno patro khuji');
}


/**
 * 2. MULTIPLE CONDITIONS WITH LOGICAL AND (&&) -> DUITAI MILTE HOBE!
 * ----------------------------------------------------------------------------
 * Scenario: Salary 20,000-er beshi HOTE HOBE **EBONG** Height 66 inch-er
 *           beshi HOTE HOBE (`salary > 20000 && height > 66`).
 *
 * Step-by-Step Evaluation:
 *  - `salary > 20000` --> `25000 > 20000` --> `true`
 *  - `height > 66`    --> `61 > 66`       --> `false`
 *  - `true && false`  --> Overall `false`! (Ekta shorto miss koray `else` cholbe)
 *
 * Real-World Software Example:
 *  - Bank Loan / Credit Card: Monthly income 30,000+ hote hobe EBONG age
 *    21+ hote hobe (`income >= 30000 && age >= 21`).
 */

if (salary > 20000 && height > 66) {
    console.log('2. Su----patro');
}
else {
    console.log('2. onno patro khuji');                  // Output: onno patro khuji
}


/**
 * 3. MULTIPLE CONDITIONS WITH LOGICAL OR (||) -> JEKONO EKTA MILLEI HOBE!
 * ----------------------------------------------------------------------------
 * Scenario: Salary 25,000-er beshi HOY **OTHOBA** Height 72 inch-er beshi HOY
 *           (`salary > 25000 || height > 72`).
 *
 * Step-by-Step Evaluation:
 *  - `salary > 25000` --> `25000 > 25000` --> `false` (Soman, boro noy!)
 *  - `height > 72`    --> `61 > 72`       --> `false`
 *  - `false || false` --> Overall `false`! (Duitai mittha howay `else` cholbe)
 *
 * Real-World Software Example:
 *  - E-Commerce Free Delivery: Order amount 1000 takar beshi OTHOBA user
 *    VIP Member (`orderAmount > 1000 || isVipMember === true`).
 */

if (salary > 25000 || height > 72) {
    console.log('3. eso baba kobul');
}
else {
    console.log('3. vaag tui mokbul');                   // Output: vaag tui mokbul
}


/**
 * 4. MORE AND MORE CONDITIONS (3-TA BA TAR BESHI CONDITION CHAINING)
 * ----------------------------------------------------------------------------
 * A) Chaining with OR (`||`):
 *    - `salary > 25000 || height > 72 || isBCS == true`
 *    - Breakdown: `false || false || true` --> Overall `true`!
 *      (Prothom duita mittha holeo 3rd condition `isBCS == true` sotti, tai pass!)
 *
 * B) Chaining with AND (`&&`):
 *    - `salary > 25000 && height > 72 && isBCS == true`
 *    - Breakdown: `false && false && true` --> Overall `false`!
 *      (3-ta condition-er shobgulo sotti na hole `&&` kokhono `true` dey na!)
 *
 * PRO TIP (Boolean Shorthand):
 *  - `isBCS == true` na likhe shudhu `isBCS` likhleo JS `true` check kore!
 *    (Jemon: `if (isBCS)` ar `if (isBCS === true)` ek e kotha).
 */

// Case A: Multiple OR (||)
if (salary > 25000 || height > 72 || isBCS == true) {
    console.log('4A. eso baba kobul');                  // Output: eso baba kobul
}
else {
    console.log('4A. vaag tui mokbul');
}

// Case B: Multiple AND (&&)
if (salary > 25000 && height > 72 && isBCS == true) {
    console.log('4B. eso baba kobul');
}
else {
    console.log('4B. vaag tui mokbul');                  // Output: vaag tui mokbul
}


/**
 * 5. COMPLEX CONDITIONS (MIXING && AND || WITH PARENTHESES)
 * ----------------------------------------------------------------------------
 * Concept: Jokhon ek e `if` statement-e `&&` ebong `||` duitai eksathe thake,
 *          tokhon Math-er BODMAS rule-er moto First Bracket `( )` diye age
 *          kontar hishab hobe ta clear kore dite hoy.
 *
 * Case 5A: `if ((salary > 25000 && hasCar == true) || isBCS == true)`
 *  - Meaning  : Hoy (Salary 25k+ EBONG Gari ache), OTHOBA (Shudhu BCS kader)!
 *  - Breakdown: `(false && false) || true`  -->  `false || true`  --> `true`!
 *
 * Case 5B: `if ((salary > 25000 || hasCar == true) && isBCS == true)`
 *  - Meaning  : (Salary 25k+ OTHOBA Gari ache — ei duitar ekta thakte hobe)
 *               EBONG sathe BCS kader-o hote-i hobe!
 *  - Breakdown: `(false || false) && true`  -->  `false && true`  --> `false`!
 *
 * Real-World Software Example (Daraz / Foodpanda Promo Code):
 *  - Offer Rule: "Cart-e 500+ taka thakte hobe EBONG (bkash payment OTHOBA
 *    nagad payment korte hobe)" -> `if (cart >= 500 && (isBkash || isNagad))`
 */

// Case 5A:
if ((salary > 25000 && hasCar == true) || isBCS == true) {
    console.log('5A. tomar 14 gosti raji');              // Output: tomar 14 gosti raji
}

// Case 5B:
if ((salary > 25000 || hasCar == true) && isBCS == true) {
    console.log('5B. tomar 14 gosti raji');
}
else {
    console.log('5B. condition match koreni');           // Output: condition match koreni
}