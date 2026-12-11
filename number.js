/**
 * ============================================================================
 *     JAVASCRIPT NUMBERS: STRING CONVERSION, NaN, PRECISION & INFINITY
 * ============================================================================
 * Note: Ei file-e Prottekta concept executable code + comment diye shajano
 *       ache. Tumi direct copy kore `node number.js` diye run korte parbe.
 * ============================================================================
 */


/**
 * 1. THE STRING + NUMBER TRAP (Concatenation vs Addition)
 * ----------------------------------------------------------------------------
 * Concept: Duita valid Number jog (+) korle mathematical addition hoy (20 + 20 = 40).
 *          Kintu ekta Number ar ekta String ('20') jog korle JS shetake math
 *          na kore pashapashi jora lagaye dey ('2020')! Etake String
 *          Concatenation bole.
 *
 * Real-World Bug Example:
 *  - HTML Form / Input Box: Website-er input field theke user jokhon quantity
 *    ba price type kore, browser shetake String ('20') hishebe pathay.
 *    Tumi convert na kore bill jog korle 20 + '20' = 2020 taka bill ashbe!
 */

var orangePrice = 20;
var chocolate = 0.5;
var applePriceValid = 20;
var applePriceString = '20';

console.log(orangePrice + applePriceValid);   // Output: 40 (Number + Number)
console.log(typeof orangePrice);              // Output: number
console.log(typeof applePriceString);         // Output: string
console.log(orangePrice + applePriceString);  // Output: 2020 (Trap! Text jora legeche)


/**
 * 2. CONVERTING STRING TO INTEGER: parseInt()
 * ----------------------------------------------------------------------------
 * Concept: `parseInt('20')` string-er vitorer shongkha-take Purno Shongkha
 *          (Integer Number)-e convert kore dey.
 *
 * WARNING (Dosomik Kete Dey!):
 *  - Tumi jodi `parseInt('22.5')` dao, tahole she dosomik-er porer `.5` kete
 *    fele shudhu `22` rakhbe! Round korbe na, shorasori decimal bad diye dibe.
 *
 * Real-World Example:
 *  - Product Quantity / Age: User input '20' ke integer number 20 banano,
 *    ba CSS pixel value '450px' theke shudhu 450 ber kore ana.
 */

var applePriceInt = parseInt('20');
console.log(typeof applePriceInt);            // Output: number
console.log(orangePrice + applePriceInt);     // Output: 40 (Ekhon thik jog hoyeche!)

var brokenDecimal = parseInt('22.5');
console.log(brokenDecimal);                   // Output: 22 (.5 hariye geche!)
console.log(orangePrice + brokenDecimal);     // Output: 42


/**
 * 3. CONVERTING STRING TO DECIMAL: parseFloat()
 * ----------------------------------------------------------------------------
 * Concept: String-er vitore jodi dosomik shongkha thake ('22.5'), tahole
 *          `parseFloat()` use korte hoy. Eta dosomik shoho exact number dey.
 *
 * Real-World Example:
 *  - E-commerce Price / Weight: Product price '22.50' taka ba parcel weight
 *    '1.75' kg ke accurate calculation-er jonno number-e convert kora.
 */

var applePriceFloat = parseFloat('22.5');
console.log(applePriceFloat);                 // Output: 22.5
console.log(orangePrice + applePriceFloat);   // Output: 42.5 (Exact calculation!)


/**
 * 4. WHAT IS NaN? (Not a Number)
 * ----------------------------------------------------------------------------
 * Concept: Tumi jodi emon kono text-ke (`'asdflkjasdf'`) number banate jao
 *          jar vitore kono shongkha nei, tahole JS convert korte na pere
 *          `NaN` (Not a Number) return kore.
 *
 * Classic JS Interview Quirk:
 *  - `typeof NaN` check korle JS dekhay `'number'`! Mane JS-er kache NaN
 *    hocche ekta "invalid/broken number type".
 *  - NaN-er sathe ja-i jog/biyog/gun koro na keno, final result-o `NaN` hobe!
 *
 * Real-World Example:
 *  - Coupon / Form Validation: User phone number-er ghore vul kore "abc"
 *    likhle `parseInt("abc")` -> `NaN` ashe. Developer-ra `isNaN()` diye
 *    check kore user-ke "Please enter a valid number" error dekhay.
 */

var garbagePrice = parseInt('asdflkjasdf;lkajsdf;');
console.log(typeof garbagePrice);             // Output: number (JS quirk!)
console.log(garbagePrice);                    // Output: NaN
console.log(orangePrice + garbagePrice);      // Output: NaN


/**
 * 5. FLOATING-POINT PRECISION ISSUE & .toFixed()
 * ----------------------------------------------------------------------------
 * Concept: Computer binary (0 ar 1) diye hisab kore bole `0.1 + 0.2` jog
 *          korle `0.3` na eshe `0.30000000000000004` ashe!
 *
 * Solution -> .toFixed(n):
 *  - Dosomik-er por koy ghor dekhate chao ta `.toFixed(n)` diye fix kora jay.
 *    Jemon: `total.toFixed(1)` -> `'0.3'`, `total.toFixed(2)` -> `'0.30'`.
 *
 * CRITICAL PRO TIP:
 *  - `.toFixed()` kintu output hishebe STRING return kore! Tai pore abar
 *    math korte chaile `parseFloat(total.toFixed(2))` kore nite hoy.
 *
 * Real-World Example:
 *  - Banking / Payment Gateway: Checkout page-e customer-ke bill dekhানোর
 *    shomoy `$19.990000000000002` na dekhiye `.toFixed(2)` diye `$19.99` dekhano.
 */

var first = 0.1;
var second = 0.2;
var total = first + second;

console.log(total);                           // Output: 0.30000000000000004
console.log(total.toFixed(2));                // Output: '0.30' (String)
console.log(total.toFixed(1));                // Output: '0.3'  (String)
console.log(parseFloat(total.toFixed(1)));    // Output: 0.3    (Back to Number)


/**
 * 6. INFINITY & -INFINITY (Zero Diye Vag Korle Ki Hoy?)
 * ----------------------------------------------------------------------------
 * Concept: Sadharon math-e kono shongkha-ke 0 diye vag kora jay na (Undefined).
 *          Kintu JavaScript program crash na koriye special value dey:
 *          - Positive number / 0  --> `Infinity`
 *          - Negative number / 0  --> `-Infinity`
 *
 * Real-World Example:
 *  - Analytics / Growth Rate: Ager masher sales chilo 0 taka, ei masher
 *    sales 5000 taka. Growth percentage ber korte gele `5000 / 0` -> `Infinity`
 *    ashbe, tai dashboard-e 0 diye vag korar age check kore nite hoy.
 */

const positiveInf = 50 / 0;
const negativeInf = -50 / 0;

console.log(positiveInf);                     // Output: Infinity
console.log(negativeInf);                     // Output: -Infinity