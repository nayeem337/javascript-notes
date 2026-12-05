/**
 * ============================================================================
 *                 JAVASCRIPT VARIABLE: DEEP DIVE ON 'var'
 * ============================================================================
 * VARIABLE = vary + able (Mane: Ja somoyer sathe change ba poriborton hoy).
 *
 * Real-World Analogy (Bazarer Box / Container):
 *  - Mone koro tomar ghor-e ekta plastic-er box ache, jar gaye sticker lagano
 *    "Chini" (Sugar). Box-ta hocche Variable, sticker-ta hocche Variable Name,
 *    ar box-er vitorer 2 kg chini hocche Value.
 *  - Chini shesh hoye gele tumi oi ek e box-e abar 5 kg chini rakhte parbe.
 *    Box ekta-i, kintu vitorer jinish (value) change hocche!
 * ============================================================================
 */


/**
 * 1. THE 5 THINGS NEEDED TO DECLARE A 'var' VARIABLE
 * ----------------------------------------------------------------------------
 * Ekta complete variable banate hole 5-ta jinish lagbe-i:
 *
 *      var     weight     =      38      ;
 *      (1)       (2)     (3)     (4)    (5)
 *
 *  (1) var    -> Keyword: JavaScript-ke signal deya je "Bhai, memory-te amar
 *                jonno ekta notun box (variable) banao".
 *  (2) weight -> Name (Identifier): Box-er gayer sticker. Pore ei naam dhorei
 *                amra data khuje ber korbo.
 *  (3) =      -> Assignment Operator: Math-er 'equal' na! Programming-e (=) mane
 *                hocche "dan pasher value-ta (38) bam pasher box-e (weight) rakho".
 *  (4) 38     -> Value (Data): Box-er vitore rakha ashol information.
 *  (5) ;      -> Semicolon: Bangla-y dari (।) ar English-e full-stop (.) jemon,
 *                JS-e ekta line shesh korar full-stop hocche (;).
 */

var weight = 38;      // Real-world: Courier parcel-er ojon 38 kg
var price = 38;       // Real-world: Ekta pen-er dam 38 taka
var year = 1995;      // Real-world: User-er jonmo shal 1995 (NID / Profile data)
var money = 2005;     // Real-world: Tomar bKash wallet-e 2005 taka balance ache


/**
 * 2. DECLARING A 'var' WITHOUT VALUE -> 'undefined' MYSTERY
 * ----------------------------------------------------------------------------
 * Concept: Tumi jodi shudhu box baniye rakho (`var age;`), kintu vitore kono
 *          value na dao, tahole JS shetar vitore automatic 'undefined' rekhe dey.
 *
 * Real-World Example:
 *  - Facebook ba Daraz-e account kholar somoy 'Age' ghor-ta optional thakle
 *    user sheta khali rekhe dey. Database-e tokhon oi user-er age = undefined.
 */

var age;
console.log(age);     // Terminal Output: undefined (Karon kono man deya hoyni)


/**
 * 3. PRINTING / CHECKING VARIABLE VALUE: console.log()
 * ----------------------------------------------------------------------------
 * Concept: Box-er vitore ki ache ta VS Code-er Terminal-e dekhar jonno
 *          `console.log(variableName)` use kora hoy.
 * Note   : Variable-er naam likhar somoy kono quotation (' ' ba " ") dibe na!
 *          Quotation dile sheta text hoye jabe, box-er vitorer value dekhabe na.
 */

console.log(money);   // Terminal Output: 2005
console.log(price);   // Terminal Output: 38


/**
 * 4. UPDATING / RE-ASSIGNING A 'var' VARIABLE (Vary in Action!)
 * ----------------------------------------------------------------------------
 * Concept: Ekbar `var` diye box bananor por, pore jodi value change korte chao,
 *          tahole ar notun kore `var` likhte hoy na! Shudhu naam likhe notun
 *          value dilei ager value muche notun value boshe jabe.
 *
 * Real-World Example:
 *  - E-commerce Cart: Shuru-te cart-e 1 ta item chilo (`var cartCount = 1;`).
 *    User aro 1 ta product add korle notun box banabo na, ager box-i update
 *    korbo (`cartCount = 2;`).
 */

var userAge = 17;     // Prothome boyosh chilo 17
userAge = 35;         // Pore update kore 35 kora holo ('var' likhar dorkar nei)

console.log(userAge); // Terminal Output: 35 (Ager 17 muche 35 hoye geche)


/**
 * 5. 'var' ER DUITA SPECIAL CHARACTERISTIC (INTERVIEW + REAL-WORLD WARNING)
 * ----------------------------------------------------------------------------
 * A) Re-declaration Allowed (Ek e naame abar 'var' likha):
 *    `var` use korle tumi vule ek e naame abar `var` likhleo JS kono error dey na!
 *    Real-World Danger: Boro project-e tumi likhle `var discount = 500;`, ar
 *    tomar teammate na jene niche likhlo `var discount = 50;`. Tahole customer
 *    500 takar jaygay 50 taka discount pabe—ar code kono error-o dekhabe na!
 *
 * B) Hoisting (Upore Tule Neya):
 *    `var` diye variable banale JS code run korar agei variable-er naam-take
 *    file-er ekdom upore tule ney (`undefined` value shoho). Tai `var` declare
 *    korar ager line-e `console.log()` korleo error na diye `undefined` dekhay.
 */

var totalBill = 500;
var totalBill = 1200;     // 'var' etake allow kore ar ager 500 overwrite kore dey
console.log(totalBill);   // Terminal Output: 1200