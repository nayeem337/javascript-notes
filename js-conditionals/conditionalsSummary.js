/**
 * ============================================================================
 *     MODULE SUMMARY & EXECUTION FLOW: IF - ELSE IF - ELSE RECAP
 * ============================================================================
 * Concept: Ei lesson-e amra puro Conditional Statement-er execution flow
 *          (code kivabe line-by-line chole ar kivabe block skip kore) sheta
 *          visual trace-er madhyome recap korbo.
 *
 * Core Execution Rule (Top-to-Bottom Short-Circuit):
 *  - JavaScript upor theke niche ekta-r por ekta condition check kore.
 *  - Jekhane PROTHOM `true` pabe, shudhu shei block-er code run korbe ebong
 *    nicher baki shob `else if` ar `else` block DIRECT SKIP kore beriye jabe!
 * ============================================================================
 */


/**
 * 1. SLIDE VISUAL TRACE: NUMBER COMPARISON (a < 8, a == 8, else)
 * ----------------------------------------------------------------------------
 * Slide Code Step-by-Step Execution Flow (When `let a = 2`):
 *
 *   Step 1: `let a = 2;`
 *           Memory-te `a` namer box-e `2` rakha holo.
 *
 *   Step 2: `if (a < 8)`  -->  `2 < 8`  -->  `true`!
 *           Prothom condition-ei `true` peye geche!
 *           Tai vitore dhuke `console.log("Number is less than 8");` run korbe.
 *
 *   Step 3: SKIP REMAINING BLOCKS!
 *           Jehetu prothom `if` block run hoye geche, tai JS `else if (a == 8)`
 *           ebong `else` block-er dike ar takabe-i na—sorasori shesh `}` er
 *           baire chole ashbe!
 */

let a = 2;

if (a < 8) {
    console.log("Number is less than 8");        // Output: Number is less than 8
}
else if (a == 8) {
    console.log("Number is equal to 8");         // Skipped!
}
else {
    console.log("Number is greater than 8");     // Skipped!
}


/**
 * DRY RUN TABLE (Value Change Korle Ki Hobe?):
 * ----------------------------------------------------------------------------
 *  - Case 1: `a = 2`  --> `if (2 < 8)` is true  --> "Number is less than 8"
 *  - Case 2: `a = 8`  --> `if (8 < 8)` is false -> `else if (8 == 8)` is true
 *                         --> "Number is equal to 8"
 *  - Case 3: `a = 15` --> `if (15 < 8)` false -> `else if (15 == 8)` false
 *                         --> `else` runs --> "Number is greater than 8"
 */


/**
 * ============================================================================
 * 2. COMPLETE 'js-conditionals' MODULE CHEAT SHEET (QUICK REVISION)
 * ============================================================================
 *
 *  A) Comparison Operators (Output sob somoy `true` ba `false` hoy):
 *     - `>`   : Greater than (Boro)
 *     - `<`   : Less than (Choto)
 *     - `>=`  : Greater than or equal (Boro ba soman)
 *     - `<=`  : Less than or equal (Choto ba soman)
 *     - `===` : Strict Equal (Value + Data Type duitai check kore - Best Practice)
 *     - `!==` : Strict Not Equal (Value ba Type alada ki na check kore)
 *
 *  B) Logical Operators:
 *     - `&&`  : Logical AND (Shob condition `true` holei `true`)
 *     - `||`  : Logical OR  (Jekono ekta condition `true` holei `true`)
 *     - `!`   : Logical NOT (Sotti-ke mittha, mittha-ke sotti kore)
 *     - `!!`  : Double NOT  (Jekono value-ke pure Boolean `true`/`false` banay)
 *
 *  C) Decision Structures:
 *     1. `if (condition) { ... }`                      -> Ek-mukhi decision
 *     2. `if (condition) { ... } else { ... }`         -> Dui-mukhi decision
 *     3. `if (...) { ... } else if (...) { ... } else` -> Multi-level ladder
 *     4. Nested `if-else`                              -> Condition-er vitore condition
 *     5. Ternary (`condition ? trueVal : falseVal`)    -> 1-line `if-else` shortcut
 * ============================================================================
 */


/**
 * 3. REAL-WORLD RECAP PROJECT: STUDENT EXAM GRADE CALCULATOR
 * ----------------------------------------------------------------------------
 * Scenario: University / SSC result system-e marks onujayi GPA grade ber kora.
 *           (Boro marks upore theke choto marks niche sajano hoyeche jate
 *           condition order-e kono bug na ashe).
 */

const marks = 84;

if (marks >= 80 && marks <= 100) {
    console.log("Grade: A+ (Outstanding!)");      // Output: Grade: A+ (Outstanding!)
}
else if (marks >= 70) {
    console.log("Grade: A");
}
else if (marks >= 60) {
    console.log("Grade: A-");
}
else if (marks >= 50) {
    console.log("Grade: B");
}
else if (marks >= 40) {
    console.log("Grade: C");
}
else if (marks >= 33) {
    console.log("Grade: D (Passed)");
}
else {
    console.log("Grade: F (Failed - Try again!)");
}