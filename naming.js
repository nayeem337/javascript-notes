/**
 * ============================================================================
 *       JAVASCRIPT KEYWORDS, VARIABLE NAMING RULES & NAMING CONVENTIONS
 * ============================================================================
 * Note: Vul syntax-gulo comment (`// ❌ WRONG`) kore rakha hoyeche jate tumi
 *       direct `node naming.js` run kore valid code-er output dekhte paro.
 * ============================================================================
 */


/**
 * 0. WHAT ARE JAVASCRIPT KEYWORDS? (Reserved Words)
 * ----------------------------------------------------------------------------
 * Concept: JavaScript language nije kaj korar jonno kichu nirdishto English
 *          shobdo age thekei reserve kore rekheche. Eguloke 'Keyword' bole.
 *          Jemon: var, let, const, true, false, null, typeof, if, else, for,
 *                 while, function, return, switch, break, class, new, try, catch.
 *
 * CRITICAL RULE ON KEYWORDS (Case-Sensitive):
 *  - JS-er shob keyword SOB SOMOY choto hater (lowercase) hoy!
 *  - `var name = 'John';`  --> ✅ RIGHT (JS chine)
 *  - `VAR name = 'John';`  --> ❌ WRONG (SyntaxError! JS `VAR` chine na)
 *  - `Var name = 'John';`  --> ❌ WRONG (SyntaxError! JS `Var` chine na)
 */


/**
 * RULE 1: NO KEYWORD IN VARIABLE NAME (Reserved Word Naam Hote Parbe Na)
 * ----------------------------------------------------------------------------
 * Concept: JS-er nijossho reserved keyword-ke tumi variable-er naam hishebe
 *          use korte parbe na.
 *
 * Real-World Analogy:
 *  - Tumi jemon tomar NID card-e nijer naam "Bangladesh" ba "Passport" rakhte
 *    parbe na (karon egula govt-er reserved shobdo), thik temni JS-er
 *    reserved keyword variable-er naam deya jay na.
 */

// ❌ WRONG:
// var false = 45;    // SyntaxError: Unexpected token 'false'
// var var = 50;      // SyntaxError: Unexpected token 'var'

// ✅ RIGHT:
var isFalse = false;
var myVar = 50;


/**
 * RULE 2: NO SPACE OR GAP IN VARIABLE NAME (Majhe Kono Faka Thakbe Na)
 * ----------------------------------------------------------------------------
 * Concept: Variable-er naam ekta single word hote hobe. Majhe space dile JS
 *          mone kore tumi duto alada command likhcho ar error dey.
 *
 * Real-World Example:
 *  - Website-er URL ba email address-e jemon majhe space thake na
 *    (`sadar uddin@gmail.com` invalid), variable-er naam-eo space invalid.
 */

// ❌ WRONG:
// var is happy = false;   // SyntaxError: Unexpected identifier 'happy'

// ✅ RIGHT:
var ishappy = true;        // Valid, kintu pora ektu koshtokor
var isHappy = true;        // Best practice (camelCase)


/**
 * RULE 3: NO QUOTATION MARKS ON VARIABLE NAME (Naam-e Quote Hobe Na)
 * ----------------------------------------------------------------------------
 * Concept: Variable-er value string hole quotation (' ' ba " ") dibe, kintu
 *          variable-er NAAM-e kokhono quotation deya jabe na!
 *
 * Why? Quotation dile JS shetake variable-er label na bhebe ekta normal String
 *      text mone kore, tai box-er naam thake na.
 */

// ❌ WRONG:
// var "address" = "kochu khet";   // SyntaxError: Unexpected string

// ✅ RIGHT:
var address = "kochu khet";


/**
 * RULE 4: CANNOT START WITH A NUMBER (Shuru-te Shongkha Hobe Na)
 * ----------------------------------------------------------------------------
 * Concept: Variable-er naamer prothom okkhor kono number (0-9) hote parbe na.
 *          Tobe prothom okkhorer por majhe ba sheshe number use kora jabe!
 *
 * Real-World Example:
 *  - E-commerce checkout form-e `address1` (Present Address) ar `address2`
 *    (Permanent Address) likha ekdom valid, kintu `1stAddress` likhle error!
 */

// ❌ WRONG:
// var 3money = 88;   // SyntaxError: Invalid or unexpected token

// ✅ RIGHT:
var money = 45;       // Valid
var money2 = 55;      // Valid (Number sheshe ache)
var m2oney = 65;      // Valid (Number majhe ache)


/**
 * RULE 5: VARIABLE NAMES ARE CASE-SENSITIVE (Choto-Boro Hater Parthikkyo)
 * ----------------------------------------------------------------------------
 * Concept: JavaScript-e 'a' ar 'A' shompurno alada! Tai ek e shobdo choto-boro
 *          hater okkhor diye likhle JS sheguloke alada alada box (variable)
 *          hishebe memory-te save kore.
 *
 * Real-World Bug Warning:
 *  - Tumi upore declare korle `var studentAge = 18;`, kintu niche bill ba
 *    result dekhar somoy likhle `console.log(StudentAge);` -> JS বলবে
 *    "ReferenceError: StudentAge is not defined"! Karon 's' ar 'S' alada.
 */

var address = "Mirpur, Dhaka";
var Address = "Dhanmondi, Dhaka";
var ADDRESS = "Uttara, Dhaka";
var addRess = "Banani, Dhaka";
var ADDress = "Gulshan, Dhaka";
// Ei 5-ta-i JS-er kache 5-ta alada variable!

var studentAge = 18;
var StudentAge = 22;
console.log(studentAge);  // Output: 18
console.log(StudentAge);  // Output: 22 (They are completely different!)


/**
 * RULE 6: HOW TO WRITE LONG VARIABLE NAMES (Naming Conventions)
 * ----------------------------------------------------------------------------
 * Problem: Onek somoy boro naam likhte hoy, jemon: "my current home address".
 *          Space deya jay na bole jodi shob ekshathe likhi:
 *          `var mycurrenthomeaddress = "AndorKilla Bandorban";`
 *          Eta valid, kintu chokhe porte khub koshto hoy!
 *
 * Solution: Developer-ra boro naam porishkar kore lekhar jonno 3-ta standard
 *           style (Naming Convention) follow kore:
 *
 *  1. camelCase (JavaScript-er Most Popular & Official Standard):
 *     - Prothom word-er shob okkhor choto hater, ar porer prottekta notun
 *       word-er prothom okkhor Boro Hater (Uter pith-er kuj-er moto!).
 *     - Kothay use hoy: JS variable, function name, object property.
 *
 *  2. snake_case (Python, SQL Database & Backend API Standard):
 *     - Shob okkhor choto hater, ar prottek word-er majhe underscore (`_`).
 *     - Kothay use hoy: Database column (`user_id`, `emp_name`), Python code.
 *
 *  3. PascalCase (Class & React Component Standard):
 *     - Prothom word shoho prottekta word-er prothom okkhor Boro Hater.
 *     - Kothay use hoy: JS Class (`class UserProfile`), React Component.
 */

// 1. camelCase (JS-e amra 99% somoy etai use korbo!)
var myCurrentHomeAddress = "AndorKilla Bandorban";
var isUserLoggedIn = true;

// 2. snake_case
var my_current_home_address = "AndorKilla Bandorban";
var emp_name = 'peter';

// 3. PascalCase
var MyCurrentHomeAddress = "AndorKilla Bandorban";
var TotalAmount = 100;

console.log(myCurrentHomeAddress); // Output: AndorKilla Bandorban


/**
 * BONUS PRO TIPS (CLEAN CODE HABITS):
 * ----------------------------------------------------------------------------
 *  - Special Characters: Variable naame shudhu underscore (`_`) ar dollar sign
 *    (`$`) allowed. Hyphen (`-`) ba `@`, `#`, `%` deya jabe na!
 *    (Jemon: `var my-age = 20;` -> ❌ WRONG, JS etake biyog '-' bhebe nibe).
 *  - Meaningful Name: `var x = 250;` na likhe `var burgerPrice = 250;` likho,
 *    jate 6 mash por nijer code nije dekhleo bujhte paro.
 */