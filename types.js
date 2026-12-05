/**
 * ============================================================================
 *        JAVASCRIPT DATA TYPES: STRING, BOOLEAN, NUMBER & 'typeof'
 * ============================================================================
 * Concept: Variable-er box-e amra ki dhoroner data rakhchi (text, number, naki
 *          yes/no), shetai hocche Data Type. JS-e data-r dhoron bujhe kaj korte
 *          hoy—karon text jog kora ar taka jog kora ek jinish na!
 * ============================================================================
 */


/**
 * 1. STRING DATA TYPE (Text / Lekha)
 * ----------------------------------------------------------------------------
 * Concept: Jekono okkhor (letter), shobdo (word), bakko (sentence), ba symbol
 *          jodi Single Quote (' ') othoba Double Quote (" ") er vitore rakha
 *          hoy, tahole JS shetake 'string' hishebe dhore ney.
 *
 * Golden Rule:
 *  - Quotation (' ' ba " ") na dile JS shetake variable name mone korbe
 *    ar "ReferenceError: ... is not defined" error dibe!
 *
 * Real-World Examples:
 *  - User Profile    : Customer-er naam ("Sadar Uddin"), bashar thikana.
 *  - Phone / NID No  : "01711223344" -> Phone number kintu 'String' hoy! Karon
 *                      number hishebe rakhle shamner '0' muche 1711223344 hoye
 *                      jabe, ar phone number diye amra jog-biyog kori na.
 */

var name = "Sadar Uddin";
var address = "Adar killa bandorban with Some katabon";
var country = 'Bangladesh';

console.log(name);        // Output: Sadar Uddin


/**
 * 2. BOOLEAN DATA TYPE (Sotti naki Mittha -> true / false)
 * ----------------------------------------------------------------------------
 * Concept: Boolean-er matro 2-ta value hoy: `true` (Ha / Yes) ar `false` (Na / No).
 *
 * Golden Rules:
 *  - Sob somoy choto hater (lowercase) likhte hoy: `true` / `false`.
 *  - Kono QUOTATION (' ' ba " ") deya jabe NA! `"true"` likhle sheta String
 *    hoye jabe, Boolean thakbe na.
 *  - Naming Convention: Boolean variable-er naam sadharonoto `is...`, `has...`,
 *    ba `passed` diye shuru hoy jate porlei bojha jay etar uttor Ha/Na hobe.
 *
 * Real-World Examples:
 *  - Exam Result     : Student pass korche ki na (`var passed = false;`).
 *  - E-Commerce      : Product stock-e ache ki na (`var inStock = true;`).
 *  - Facebook / App  : User login kora ache ki na (`var isLoggedIn = true;`).
 *  - Payment Status  : Bill pay hoyeche ki na (`var isPaid = false;`).
 */

var isRich = true;
var passed = false;

console.log(passed);      // Output: false


/**
 * 3. NUMBER / NUMERIC DATA TYPE (Shongkha)
 * ----------------------------------------------------------------------------
 * Concept: Purno shongkha (555) ba dosomik shongkha (99.50)—jekono math-er
 *          shongkha quotation CHARA likhle sheta 'number' type.
 *
 * Real-World Warning (String vs Number Trap):
 *  - `var price = 555;`   -> Eta Number (Math kora jabe: 555 + 45 = 600).
 *  - `var price = "555";` -> Quotation deyar karone eta String hoye geche!
 *                            Ekhon `"555" + 45` korle jog na hoye pashapashi
 *                            boshe `"55545"` hoye jabe!
 */

var price = 555;          // Real-world: Ekta T-shirt-er dam 555 taka


/**
 * 4. 'typeof' OPERATOR (Data Type Check Korar Detective Tool)
 * ----------------------------------------------------------------------------
 * Concept: Ekta variable-er vitore ashole kon type-er data ache (string,
 *          number, naki boolean) ta janar jonno `typeof` use kora hoy.
 *
 * Real-World Example:
 *  - Website-er form theke user jokhon age ba price input dey, browser onek
 *    somoy shetake String ("555") hishebe pathay. Payment calculation korar
 *    age developer-ra `typeof` diye check kore ney data-ta asholei Number ki na.
 */

console.log(typeof passed);   // Output: boolean
console.log(typeof country);  // Output: string
console.log(typeof price);    // Output: number

// Bonus Check: Quotation dile number-o string hoye jay
var fakePrice = "555";
console.log(typeof fakePrice); // Output: string