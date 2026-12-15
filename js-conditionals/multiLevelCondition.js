/**
 * MULTI_LEVEL CONDITION
 */


/**
 * ============================================================================
 *       JAVASCRIPT MULTI-LEVEL CONDITION: 'if' -> 'else if' -> 'else'
 * ============================================================================
 * Concept: Jokhon 2-tar beshi option ba step thake (jemon: Exam Grade A+, A, B,
 *          C, F; ba E-Commerce Discount Tier), tokhon shudhu `if` ar `else`
 *          diye kaj hoy na. Tokhon amra `else if` diye "Shiri" (Ladder)-er
 *          moto ekta-r por ekta condition check kori.
 *
 * How JS Executes a Multi-Level Ladder (Top-to-Bottom Short-Circuit Rule):
 *  1. JS shobar uporer `if` condition-ta age check kore.
 *  2. Jodi sheta `true` hoy, tahole oi block-er code run kore ar NUCHER AR
 *     KONO `else if` BA `else` CHECK KORE NA! Direct beriye ashe.
 *  3. Jodi prothom `if` `false` hoy, kebol tokhon-i porer `else if` check kore.
 *  4. Upore kono condition-i na mille shobar shesher `else` (default) run hoy.
 *
 * Real-World Scenario (Daraz / Aarong Tiered Discount System):
 *  - Customer 5,000 taka ba tar beshi kinle  -> 10% Discount
 *  - Customer 2,500 takar beshi kinle (kintu 5,000-er kom) -> 5% Discount
 *  - Customer 2,500 taka ba tar kom kinle   -> Kono discount nei (Full price)
 * ============================================================================
 */

const price = 4000;

if (price >= 5000) {
    // Step 1: 5000 ba tar beshi kinle 10% discount
    const discount = price * 10 / 100;
    const payAmount = price - discount;
    console.log("10% Discount Applied! Pay:", payAmount);
}
else if (price > 2500) {
    // Step 2: 2500-er beshi (2501 theke 4999 porjonto) kinle 5% discount
    // Note: Ekhane `price < 5000` alada kore likhte hoyni, karon 5000+ hole
    //       uporer `if` block-ei dhuke jeto!
    const discount = price * 5 / 100;
    const payAmount = price - discount;
    console.log("5% Discount Applied! Pay:", payAmount);      // Output: 3800
}
else {
    // Step 3: 2500 ba tar kom kinle kono discount nei
    console.log("No Discount. Full Price:", price);
}


/**
 * DRY RUN (Different Price Diye Test Korle Ki Hobe?):
 * ----------------------------------------------------------------------------
 *  - Case 1: `price = 10000` -> Step 1 (`10000 >= 5000`) true -> 10% off = 9000
 *  - Case 2: `price = 5000`  -> Step 1 (`5000 >= 5000`)  true -> 10% off = 4500
 *  - Case 3: `price = 4000`  -> Step 1 false, Step 2 (`4000 > 2500`) true -> 5% off = 3800
 *  - Case 4: `price = 2500`  -> Step 1 false, Step 2 (`2500 > 2500`) false -> Step 3 (else) = 2500
 *  - Case 5: `price = 2000`  -> Step 1 false, Step 2 false -> Step 3 (else) = 2000
 */