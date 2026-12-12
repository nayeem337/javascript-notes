/**
 * COMPARISON
 * 1. bigger: >
 * 2. less: <
 * 3. equal: ==
 * 4. greater than or equal: >=
 * 5. less than or equal: <=
 * 6. not equal: !=
 *
 * ----------------
 * 7. and: &&
 * 8. or: ||
 */


/**
 * ============================================================================
 *       JAVASCRIPT COMPARISON & LOGICAL OPERATORS (aunty.js Notes)
 * ============================================================================
 * Concept: Real life-e pasher bashar aunty jemon tulona (compare) koren—
 *          "Kar GPA beshi?", "Kar salary kom?", "Boyosh ki 18 hoyeche?"—
 *          programming-eo decision neyar jonno duita value-r moddhe compare
 *          korte hoy.
 *
 * Golden Rule:
 *  - Comparison Operator-er output SOB SOMOY Boolean (`true` othoba `false`)
 *    hoy! Kono number ba text return kore na.
 * ============================================================================
 */


/**
 * 1. GREATER THAN / BIGGER (>) -> Boro Ki Na?
 * ----------------------------------------------------------------------------
 * Concept: Bam pasher value-ta dan pasher value-er cheye boro hole `true`,
 *          choto ba soman hole `false`.
 *
 * Real-World Examples:
 *  - E-Commerce Free Delivery : Order amount 500 takar beshi (`order > 500`)
 *                               hole free delivery pabe.
 *  - Aunty's GPA Comparison   : Pasher bashar cheler GPA 5.00, tomar 4.80 ->
 *                               `4.80 > 5.00` (false).
 */

var myMoney = 800;
var friendMoney = 500;
console.log("1. myMoney > friendMoney:", myMoney > friendMoney);     // Output: true
console.log("1. 500 > 500:", 500 > 500);                             // Output: false (Soman hole boro na!)


/**
 * 2. LESS THAN (<) -> Choto Ki Na?
 * ----------------------------------------------------------------------------
 * Concept: Bam pasher value-ta dan pasher value-er cheye choto hole `true`,
 *          boro ba soman hole `false`.
 *
 * Real-World Examples:
 *  - Daraz Low Stock Alert : Product stock 5-tar kom (`stock < 5`) hole
 *                            screen-e "Only few items left!" dekhano.
 *  - Underage Check        : Boyosh 18-er kom (`age < 18`) hole driving
 *                            license-er jonno apply kora jabe na.
 */

var productStock = 3;
console.log("2. Low Stock (stock < 5):", productStock < 5);          // Output: true
console.log("2. myMoney < friendMoney:", myMoney < friendMoney);     // Output: false


/**
 * 3. EQUAL TO (== vs ===) -> Soman Ki Na?
 * ----------------------------------------------------------------------------
 * CRITICAL WARNING (= vs ==):
 *  - Single `=`  -> Assignment Operator (Box-e value rakha: `var x = 10;`).
 *  - Double `==` -> Comparison Operator (Duita jinish soman ki na check kora).
 *
 * Loose Equal (==) vs Strict Equal (===):
 *  - `==`  (Loose Equal)  : Shudhu VALUE check kore, data type check kore na!
 *                           Tai `10 == '10'` dile JS `true` bole (Trap!).
 *  - `===` (Strict Equal) : VALUE ebong DATA TYPE duitai check kore!
 *                           Tai `10 === '10'` dile `false` bolbe (Best Practice).
 *
 * Real-World Example:
 *  - OTP / Coupon Match : User-er deya OTP code server-er saved OTP-r sathe
 *                         huhu milche ki na check kora (`userOtp === serverOtp`).
 */

var savedOtp = 4589;
var userOtp = 4589;
console.log("3. OTP Matched (==):", savedOtp == userOtp);            // Output: true
console.log("3. Loose Equal (10 == '10'):", 10 == '10');             // Output: true  (Type ignore kore)
console.log("3. Strict Equal (10 === '10'):", 10 === '10');          // Output: false (Number vs String)


/**
 * 4. GREATER THAN OR EQUAL (>=) -> Boro OTHOBA Soman Ki Na?
 * ----------------------------------------------------------------------------
 * Concept: Duita shorto-r jekono ekta millei `true` (Hoy boro, noyto soman).
 *
 * Real-World Examples:
 *  - Voter / NID Card : Boyosh 18 ba tar beshi (`age >= 18`) hole NID pabe.
 *                       Boyosh exact 18 holeo `true`, 25 holeo `true`!
 *  - Exam Pass Mark   : 33 ba tar beshi (`marks >= 33`) pele student pass.
 */

var candidateAge = 18;
console.log("4. Voter Eligible (age >= 18):", candidateAge >= 18);   // Output: true


/**
 * 5. LESS THAN OR EQUAL (<=) -> Choto OTHOBA Soman Ki Na?
 * ----------------------------------------------------------------------------
 * Concept: Value-ta choto holeo `true`, abar exact soman holeo `true`!
 *
 * Real-World Examples:
 *  - Budget Shopping : Tomar budget 1000 taka. Panjabi-r dam 1000 taka ba tar
 *                      kom (`price <= 1000`) hole tumi kinte parbe.
 *  - Elevator Limit  : Lift-er max capacity 500 kg (`weight <= 500`).
 */

var budget = 1000;
var panjabiPrice = 1000;
console.log("5. Can Buy (price <= budget):", panjabiPrice <= budget); // Output: true


/**
 * 6. NOT EQUAL (!= vs !==) -> Osoman (Ek Rokom NOY) Ki Na?
 * ----------------------------------------------------------------------------
 * Concept: Programming-e `!` (Exclamation mark) mane "NOT" (Na / Ulto).
 *          `!=` mane "Soman NOY". Duita value alada hole `true`, soman hole `false`.
 *          - `!=`  : Loose Not Equal (Shudhu value alada ki na dekhe).
 *          - `!==` : Strict Not Equal (Value ba type jekono ekta alada holei true).
 *
 * Real-World Examples:
 *  - Password Reset : Notun password purano password-er soman hote parbe na!
 *                     (`newPassword !== oldPassword` -> true hole accept korbe).
 *  - Cart Checkout  : Cart khali na hole (`cartItems != 0`) "Order Now" button
 *                     active kora.
 */

var oldPassword = "pass123";
var newPassword = "pass456";
console.log("6. Different Password (!==):", newPassword !== oldPassword); // Output: true
console.log("6. 10 != 10:", 10 != 10);                                     // Output: false (Karon tara soman)


/**
 * ============================================================================
 * LOGICAL OPERATORS: EKADIK CONDITION EKSHATHE CHECK KORA (&&, ||)
 * ============================================================================
 */

/**
 * 7. LOGICAL AND (&&) -> "EBONG" (Shobgulo Condition Sotti Hote Hobe!)
 * ----------------------------------------------------------------------------
 * Concept: Jokhon 2-ta ba tar beshi shorto-i puron kora badhyotamulok, tokhon
 *          `&&` use hoy. Ekta shorto `false` holei puro result `false`!
 *
 * Truth Table:
 *  - true  && true  --> true   (Duitai thik ache)
 *  - true  && false --> false  (Ekta miss hoise)
 *  - false && true  --> false  (Ekta miss hoise)
 *  - false && false --> false
 *
 * Real-World Examples:
 *  - Facebook Login : Email thik thakte hobe EBONG Password-o thik thakte hobe!
 *  - Aunty's Choice : Cheler Bhalo Salary thakte hobe EBONG Nijer Bari thakte
 *                     hobe (`isGoodSalary && hasOwnHouse`).
 */

var isEmailCorrect = true;
var isPasswordCorrect = true;
var canLogin = isEmailCorrect && isPasswordCorrect;
console.log("7. Login Success (&&):", canLogin);                     // Output: true

var hasGoodSalary = true;
var hasOwnHouse = false;
console.log("7. Aunty Approved (&&):", hasGoodSalary && hasOwnHouse); // Output: false


/**
 * 8. LOGICAL OR (||) -> "OTHOBA" (Jekono Ekta Condition Sotti Holei Hobe!)
 * ----------------------------------------------------------------------------
 * Concept: Ekadhik option-er moddhe JEKONO EKTA `true` holei final result
 *          `true` hobe! Shobgulo `false` hole kebol `false` hobe.
 *
 * Truth Table:
 *  - true  || false --> true   (Ekta option mile geche!)
 *  - false || true  --> true   (Ekta option mile geche!)
 *  - true  || true  --> true
 *  - false || false --> false  (Konotai mileni)
 *
 * Real-World Examples:
 *  - Online Payment : Customer-er kache bKash OTHOBA Nagad OTHOBA Credit Card—
 *                     jekono ekta thaklei she payment korte parbe!
 *  - Office Holiday : Ajke Friday OTHOBA Saturday hole office chhuti.
 */

var hasBkash = false;
var hasNagad = true;
var canPayOnline = hasBkash || hasNagad;
console.log("8. Payment Possible (||):", canPayOnline);              // Output: true