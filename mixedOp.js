/**
 * ============================================================================
 *       JAVASCRIPT MIXED OPERATIONS: STRING CONCATENATION & TYPE COERCION
 * ============================================================================
 * Concept: Jokhon ekta String ar ekta Number-er majhe math operation (`+`, `-`,
 *          `*`, `/`) kora hoy, tokhon JavaScript operator-er dhoron bujhe
 *          alag alag behavior dekhay.
 *
 * The Golden Secret:
 *  - `+` operator-er 2-ta kaj ache: Number jog kora + Text jora lagano.
 *    Tai ekta String pailei `+` text jora laganoke priority dey!
 *  - `-`, `*`, `/` operator-er shudhu 1-ta-i kaj: Math kora! Tai text-er
 *    vitore shongkha (`'20'`) thakle JS automatic shetake Number baniye math
 *    kore fele (etake Implicit Type Coercion bole).
 * ============================================================================
 */


/**
 * 1. STRING CONCATENATION (+ Diye Duita Text Jora Lagano)
 * ----------------------------------------------------------------------------
 * Concept: Duita String-er majhe `+` dile tara pashapashi boshe ekta notun
 *          String toiri kore. JS kintu majhe automatic kono space dey na!
 *
 * Real-World Example (User Profile / Certificate / Greeting):
 *  - Registration form-e user-er `firstName` ('Mobarok') ar `lastName`
 *    ('Tobarok') alada box-e neya hoy. Dashboard-e "Welcome, Mobarok Tobarok"
 *    dekhanor jonno majhe ekta `' '` (faka space) jog korte hoy.
 */

var first = 'Mobarok';
var second = 'Tobarok';

var fullNameNoSpace = first + second;
console.log(fullNameNoSpace);               // Output: MobarokTobarok (Space nei!)

var fullNameWithSpace = first + ' ' + second;
console.log(fullNameWithSpace);             // Output: Mobarok Tobarok (Proper!)


/**
 * 2. STRING + NUMBER WITH (+) -> STRING WINS! (Concatenation Trap)
 * ----------------------------------------------------------------------------
 * Concept: `'40' + 2` korle JS dekhe bam pashe `'40'` ekta String. Tokhon she
 *          dan pasher `2`-keo String `'2'` baniye pashapashi jora lagaye dey -> `'402'`.
 *
 * Multi-Step Trap (Bam Theke Dan-e Hishab Hoy!):
 *  - `10 + 20 + '30'` -> Prothome `10 + 20 = 30` (Number), tarpor `30 + '30' = '3030'`!
 *  - `'30' + 10 + 20` -> Prothome `'30' + 10 = '3010'` (String), tarpor `'3010' + 20 = '301020'`!
 *
 * Real-World Bug Example:
 *  - Cart Quantity: User-er cart-e `'40'` taka (form theke string hoye ashche)
 *    ar delivery charge `2` taka. Convert na kore `+` korle bill ashbe `'402'` taka!
 */

console.log('40' + 2);                      // Output: 402 (String)
console.log(2 + '40');                      // Output: 240 (String)
console.log(10 + 20 + '30');                // Output: 3030 (String)


/**
 * 3. SUBTRACTION (-) WITH STRING & NUMBER -> NUMBER WINS! (Auto Conversion)
 * ----------------------------------------------------------------------------
 * Concept: Biyog (`-`) diye kokhono duita text jora lagano jay na! Tai JS
 *          jokhon dekhe `40 - '20'` ba `'50' - 10`, tokhon JS automatic string
 *          `'20'`-ke Number `20` ar `'50'`-ke Number `50`-e convert kore biyog
 *          kore fele!
 *
 * Real-World Example:
 *  - Promo Discount Input: Coupon box theke discount `'20'` string hishebe
 *    ashleo `totalBill - discount` (`40 - '20'`) korle JS thik-i `20` taka
 *    hisab kore dey! (Tobe safe thakar jonno `parseInt`/`Number` use kora best).
 */

console.log(40 - '20');                     // Output: 20 (Number)
console.log('50' - 10);                     // Output: 40 (Number)


/**
 * 4. BONUS: MULTIPLICATION (*) & DIVISION (/) WITH NUMERIC STRINGS
 * ----------------------------------------------------------------------------
 * Concept: Biyog (`-`) er motoi gun (`*`) ar vag (`/`) shudhu math-er kaj
 *          kore. Tai string-er vitore pure number thakle JS automatic number
 *          baniye gun ba vag kore dey.
 *
 * Warning (Non-Numeric String -> NaN):
 *  - String-er vitore jodi number na theke letter thake (jemon: `40 - 'taka'`),
 *    tahole JS convert korte na pere `NaN` (Not a Number) return korbe!
 */

console.log('10' * 5);                      // Output: 50 (Number)
console.log('100' / '4');                   // Output: 25 (Number)
console.log(40 - 'taka');                   // Output: NaN (Karon 'taka' number na)