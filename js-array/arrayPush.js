/**
 * ============================================================================
 *     JAVASCRIPT ARRAY .push(): SHESHE NOTUN ELEMENT ADD KORA
 * ============================================================================
 * Concept: Ekta array-er ekdom SHESHE (end/right side-e) ekta ba ekadhik notun
 *          element jog korar jonno `.push()` method use kora hoy.
 *          (Banglay: Line-er pichone notun manush dar korano!)
 *
 * Key Rules:
 *  - `.push()` mul (original) array-take shorasori poriborton (mutate) kore.
 *  - Ekshathe 1-ta item-o push kora jay, abar comma `,` diye multiple item-o
 *    push kora jay: `arr.push(a)` othoba `arr.push(a, b, c)`.
 *  - Duplicate value thakleo `.push()` sheta bad dey na—sheshe add kore dey.
 *  - `const` diye array declare korleo `.push()` kaj kore! Karon `const` puro
 *    box replace korte dey na, kintu box-er vitorer list-e item jog-biyog
 *    korte dey.
 *
 * Note on Return Value (Interview & Beginner Trap!):
 *  - `numbers.push(44)` run korle she notun array return kore na—she return
 *    kore array-er NOTUN `.length` (shongkha)!
 * ============================================================================
 */


/**
 * 1. VIDEO EXAMPLE: ADDING SINGLE & MULTIPLE ELEMENTS
 * ----------------------------------------------------------------------------
 * Step-by-Step Trace:
 *  - Shuru-te `numbers` = [ 12, 87, 98, 45 ]   (length: 4)
 *  - `numbers.push(44)`       -> sheshe 44 jog holo (length: 5)
 *  - `numbers.push(65)`       -> sheshe 65 jog holo (length: 6)
 *  - `numbers.push(98, 11, 9)`-> ekshathe 3-ta item jog holo (length: 9)
 *    (Kheyal koro: `98` age thekei chilo, tao notun kore sheshe add hoyeche!)
 */


const ages = [];
const numbers = [12, 87, 98, 45];

console.log("Before push:", numbers);       // Output: [ 12, 87, 98, 45 ]

numbers.push(44);
numbers.push(65);
numbers.push(98, 11, 9);

console.log("After push :", numbers);

// Output:
// [
//   12, 87, 98, 45, 44,
//   65, 98, 11,  9
// ]


/**
 * 2. STARTING WITH AN EMPTY ARRAY (MOST COMMON PATTERN!)
 * ----------------------------------------------------------------------------
 * Concept: Real project-e age ekta khali array (`const ages = [];`) banano
 *          hoy, tarpor user input / API / loop theke ekta ekta kore data
 *          `.push()` kore vora hoy.
 */


ages.push(18);
ages.push(21, 25);
console.log("\nAges array:", ages);         // Output: [ 18, 21, 25 ]


/**
 * 3. REAL-WORLD SOFTWARE EXAMPLES (APPS & WEBSITES)
 * ----------------------------------------------------------------------------
 * A) E-Commerce Shopping Cart (Daraz / Foodpanda):
 *    - User jokhon "Add to Cart" button-e click kore, tokhon oi product-ti
 *      `cart` array-er sheshe `.push()` hoye jay—ebong return kora new length
 *      diye cart icon-er badge count (`3`) update kora hoy!
 *
 * B) WhatsApp / Messenger Chat History:
 *    - Notun message pathale sheta chat list-er ekdom niche (sheshe) push hoy.
 */

const cart = ['T-Shirt', 'Watch'];
const newCartCount = cart.push('Shoes');    // 'Shoes' add hobe + return korbe 3

console.log("\n--- Real-World Cart Example ---");
console.log("Cart Items    :", cart);       // Output: [ 'T-Shirt', 'Watch', 'Shoes' ]
console.log("Badge Count   :", newCartCount); // Output: 3 (Number, array noy!)


/**
 * 4. COMMON TRAPS & QUICK PREVIEW (.pop())
 * ----------------------------------------------------------------------------
 * Trap A (Return Value Confusion):
 *  - Vul : `const updated = cart.push('Cap');`  -> `updated` hobe `4` (Number!)
 *  - Thik: Age `cart.push('Cap');` call koro, tarpor `cart` variable use koro.
 *
 * Trap B (Array-er vitore Array Push kora):
 *  - `arr.push([3, 4])` dile `[3, 4]` ekta nested array hoye dhuke jabe!
 *  - Item-gulo alada kore flat vabe jog korte spread `...` use koro:
 *    `arr.push(...[3, 4])`
 *
 * Quick Preview (Next Part — `.pop()`):
 *  - `.push()` jemon sheshe item ADD kore, thik ulto vabe `.pop()` shesher
 *    item-ta REMOVE kore (porer lesson-e details-e dekhbe).
 */

const demoA = [1, 2];
demoA.push([3, 4]);
console.log("\n--- Push Array Trap ---");
console.log("Nested push  :", demoA);       // Output: [ 1, 2, [ 3, 4 ] ]  (length: 3)

const demoB = [1, 2];
demoB.push(...[3, 4]);                      // Spread operator diye flat merge
console.log("Spread push  :", demoB);       // Output: [ 1, 2, 3, 4 ]      (length: 4)