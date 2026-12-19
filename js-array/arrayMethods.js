/**
 * ============================================================================
 *    EASY GUIDE: ARRAY join(), concat(), slice() & splice()
 * ============================================================================
 * Shohoj Bhashay 4-ta Method-er Kaj (1 Line-e Mone Rakho):
 *
 *   1. join()   -> Array-er item-guloke jura diye ekta STRING (text) banay.
 *   2. concat() -> Duita alada array-ke pashapashi jura diye NOTUN array banay.
 *   3. slice()  -> Array theke kichu item COPY kore ney (original thik thake).
 *   4. splice() -> Array theke item KETE fele / add kore (original CHANGE hoy!).
 * ============================================================================
 */


/**
 * ============================================================================
 * 1. join() — ARRAY THEKE EKTA STRING (SENTENCE / TEXT) BANANO
 * ============================================================================
 * Analogy (Real Life):
 *  - Mone koro tomar kache alada alada 5-ta puti (bead) ache:
 *    ['Insta', 'Fb', 'Snap', 'x', 'Youtube']
 *  - `join()` ekta suta diye shobguloke gathe ekta lamba mala (String) banay!
 *
 * Mone Rakhar 3-ta Rule:
 *  - Return kore: Ekta STRING (ar array thake na).
 *  - Mul (original) array: Konoi change hoy na!
 *  - Separator: Bracket-er vitore je chihno (`, `, ` - `, ` | `, ` `) dibe,
 *    item-gulor majhe shetai boshbe. Kichu na dile default comma (`,`) boshe.
 *
 * Note (Slide vs Actual Terminal Output):
 *  - Slide-er chobi-te space-soho `'Insta, Fb, ...'` dekhano hoyeche, kintu
 *    JS-e khali `apps.join()` likhle space chara `'Insta,Fb,Snap,x,Youtube'`
 *    ashe! Space chaile `apps.join(', ')` likhte hoy.
 */

const apps = ['Insta', 'Fb', 'Snap', 'x', 'Youtube'];

console.log("--- 1. join() ---");
console.log("Default join()    :", apps.join());       // Output: Insta,Fb,Snap,x,Youtube
console.log("With comma+space  :", apps.join(', '));   // Output: Insta, Fb, Snap, x, Youtube
console.log("With dash ( - )   :", apps.join(' - '));  // Output: Insta - Fb - Snap - x - Youtube
console.log("With pipe ( | )   :", apps.join(' | '));  // Output: Insta | Fb | Snap | x | Youtube
console.log("No gap ('')       :", apps.join(''));     // Output: InstaFbSnapxYoutube
console.log("Original apps     :", apps);              // Output: [ 'Insta', 'Fb', 'Snap', 'x', 'Youtube' ] (unchanged!)


/**
 * ============================================================================
 * 2. concat() — DUITA ARRAY-KE JURA DEYA (TRAIN-ER BOGI JURA)
 * ============================================================================
 * Analogy (Real Life):
 *  - Train-er duita alada bogi ache:
 *      `data1` (Holud bogi): ['Apple', 'Google', 'OpenAI']
 *      `data2` (Nil bogi)  : ['LV', 'MK', 'HNM']
 *  - `data1.concat(data2)` korle `data1`-er pichone `data2` lege ekta notun
 *    lamba train (`result`) toiri hoy!
 *
 * Mone Rakhar Rule:
 *  - Return kore: Ekta NOTUN jura deya array.
 *  - Mul array (`data1` ar `data2`): Konoi change hoy na!
 *  - Chaile 2-tar beshi array-o jura dite paro: `arr1.concat(arr2, arr3)`.
 */

const data1 = ['Apple', 'Google', 'OpenAI'];
const data2 = ['LV', 'MK', 'HNM'];

const result = data1.concat(data2);

console.log("\n--- 2. concat() ---");
console.log("Merged result     :", result);            // Output: [ 'Apple', 'Google', 'OpenAI', 'LV', 'MK', 'HNM' ]
console.log("Original data1    :", data1);             // Output: [ 'Apple', 'Google', 'OpenAI' ] (unchanged!)
console.log("Original data2    :", data2);             // Output: [ 'LV', 'MK', 'HNM' ] (unchanged!)


/**
 * ============================================================================
 * 3. slice(start, end) — KETE COPY KORA (ORIGINAL THIK THAKE!)
 * ============================================================================
 * Analogy (Real Life):
 *  - Pizza theke 2-ta tukra kete alada plate-e neya, ba cake-er majhkhan
 *    theke ekta slice select kore COPY kora.
 *
 * Syntax: `array.slice(startIndex, endIndex)`
 *
 * SHOBCHEYE IMPORTANT RULE (START Inclusive, END Exclusive):
 *  - `start` index theke neya SHURU korbe (start-ta thakbe!).
 *  - `end` index-er THIK AG PORJONTO nibe (end-ta bad porbe!).
 *  - Formula: `slice(1, 5)` -> index `1, 2, 3, 4` nibe (5 nibe na!).
 *  - Mul (original) array: Konoi change hoy na!
 */

console.log("\n--- 3. slice() ---");

// --- Example A: Pizza Visual Logic (slice(2, 4)) ---
// Slide-er pizza-te 1-7 number chilo logic bujhanor jonno; JS-e index 0 theke
// shuru hoy bole 0-7 dhorle `pizza.slice(2, 4)` exact Slice 2 ar Slice 3 dey!
const pizza = ['Slice 0', 'Slice 1', 'Slice 2', 'Slice 3', 'Slice 4', 'Slice 5', 'Slice 6', 'Slice 7'];
const pizzaCut = pizza.slice(2, 4);                    // index 2 & 3 nibe (4-er age thambe)

console.log("Pizza slice(2, 4) :", pizzaCut);          // Output: [ 'Slice 2', 'Slice 3' ]
console.log("Original pizza    :", pizza.length);      // Output: 8 (kono tukrai harayni!)

// --- Example B: Fruits Slide Example (fruits.slice(1, 5)) ---
//
//   Index :    0        1        2         3          4          5       6
//   Fruit :  Apple    Mango   Banana    Grapes   Blueberry     Kiwi   Papaya
//                     |<------ slice(1, 5) ------>|
//                     (1 theke shuru, 5-er ag porjonto: 1, 2, 3, 4)
//
const fruits = ['Apple', 'Mango', 'Banana', 'Grapes', 'Blueberry', 'Kiwi', 'Papaya'];
const selectedFruits = fruits.slice(1, 5);

// Note: Slide-e bujhanor subidhar jonno 1-4 index-ei dekhano ache, kintu JS-e
//       notun `selectedFruits` array-r index abar 0, 1, 2, 3 diye shuru hoy!
console.log("Fruits slice(1,5) :", selectedFruits);    // Output: [ 'Mango', 'Banana', 'Grapes', 'Blueberry' ]
console.log("Original fruits   :", fruits);            // Output: [ 'Apple', 'Mango', 'Banana', 'Grapes', 'Blueberry', 'Kiwi', 'Papaya' ]


/**
 * ============================================================================
 * 4. splice(start, deleteCount) — ASHOL ARRAY THEKE KETE FELA / EDIT KORA!
 * ============================================================================
 * Analogy (Real Life):
 *  - `slice()` holo Xerox copy kora (original thik thake).
 *  - `splice()` holo KACHI diye ashol kagoj thekei kete ber kore fela!
 *
 * Syntax: `array.splice(startIndex, deleteCount, itemToAdd1, itemToAdd2, ...)`
 *
 * SHOBCHEYE BODO PARTHOKKO (`slice` vs `splice`):
 *  - 2nd number-ta `endIndex` NOY — eta holo `deleteCount` (KOYTA item katbo)!
 *  - `splice()` mul (original) array-ke SHORASORI CHANGE (mutate) kore!
 *  - Return kore: Je item-gulo kete ber kora hoyeche, tader ekta array.
 *  - 2nd number (`deleteCount`) na dile `startIndex` theke SHESH porjonto shob
 *    kete fele!
 */

console.log("\n--- 4. splice() ---");

// Slide Visual Map:
//   Index  :   0    1    2    3    4    5    6
//   Letter :  'A'  'B'  'C'  'D'  'E'  'F'  'G'
const letters = ['A', 'B', 'C', 'D', 'E', 'F', 'G'];
console.log("Start letters     :", letters);           // Output: [ 'A', 'B', 'C', 'D', 'E', 'F', 'G' ]

// Step 1: Index 5 ('F') theke 2-ta item ('F', 'G') kete ber koro
const removedStep1 = letters.splice(5, 2);
console.log("Removed (5, 2)    :", removedStep1);      // Output: [ 'F', 'G' ]
console.log("Remaining letters :", letters);           // Output: [ 'A', 'B', 'C', 'D', 'E' ]

// Step 2: Shudhu index 2 ('C') dile -> index 2 theke SHESH porjonto shob kete felbe!
const removedStep2 = letters.splice(2);
console.log("Removed (2)       :", removedStep2);      // Output: [ 'C', 'D', 'E' ]
console.log("Final letters     :", letters);           // Output: [ 'A', 'B' ]

// Bonus: splice() diye majhkhane REPLACE ba ADD kora!
const colors = ['Red', 'Green', 'Blue'];
colors.splice(1, 1, 'Yellow');                         // Index 1 theke 1-ta ('Green') bad diye 'Yellow' boshalo
console.log("After replace     :", colors);            // Output: [ 'Red', 'Yellow', 'Blue' ]

colors.splice(1, 0, 'Purple');                         // Index 1-e 0-ta bad diye 'Purple' dhukalo
console.log("After insert      :", colors);            // Output: [ 'Red', 'Purple', 'Yellow', 'Blue' ]


/**
 * ============================================================================
 * 5. QUICK CHEAT SHEET: EK NOJORE SHOBGULO (EXAM & INTERVIEW GOLD!)
 * ============================================================================
 *  ---------------------------------------------------------------------------
 *  | Method   | Kaj Ki?                | Original Change? | Return Value     |
 *  |----------|------------------------|------------------|------------------|
 *  | join()   | Jura diye String banay | NO (Safe)        | String           |
 *  | concat() | 2+ Array jura dey      | NO (Safe)        | New Merged Array |
 *  | slice()  | Range copy kore        | NO (Safe)        | New Sliced Array |
 *  | splice() | Kete fele / Add kore   | YES (Mutates!)   | Removed Items [] |
 *  ---------------------------------------------------------------------------
 *
 *  Easy Spelling Trick:
 *   - `slice`  (choto banan) -> Shudhu copy kore, original bhalo thake.
 *   - `splice` (ekta 'p' beshi = Power!) -> Original kete/edit kore change kore!
 * ============================================================================
 */