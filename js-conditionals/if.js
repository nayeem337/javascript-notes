/**
 * Tui jodi amake khawas
 * taile ami asbo
 *
 * ----------------
 * if you buy food for me
 *     i will come
 *
 * ----------------
 * if briyani price less than 300 taka
 *     i will buy
 *
 *
 * --------STRUCTURE--------
 * 
 * if (condition){
 *
 * }
 * 
 */


/**
 * ============================================================================
 *        JAVASCRIPT CONDITIONAL BRANCHING: 'if' & 'else' STATEMENTS
 * ============================================================================
 * Concept: Real life-e amra prottek muhurte condition (shorto) dekhe decision
 *          nei—jemon: "Bristi hole chhata nibo, na hole nibo na."
 *          Programming-e code-ke ei decision neyar khomota deyai hocche
 *          Conditional Branching (`if` / `else`).
 *
 * How It Works:
 *  - `if (condition)` er vitorer condition-ta jodi `true` (truthy) hoy, tahole
 *    second bracket `{ ... }` er vitorer code run korbe.
 *  - Condition-ta jodi `false` (falsy) hoy, tahole JS `if` block-ta skip kore
 *    chole jabe!
 * ============================================================================
 */


/**
 * 1. ONLY 'if' STATEMENT (Ek-mukhi Decision)
 * ----------------------------------------------------------------------------
 * Concept: Jokhon condition sotti hole ekta kaj korbo, ar mittha hole kichu-i
 *          korar dorkar nei, tokhon shudhu `if` use hoy.
 *
 * Real-World Example (Restaurant / Food Budget):
 *  - Tomar kache 300 taka budget ache. Biriyani-r dam jodi 300 takar kom hoy
 *    (`biryaniPrice < 300`), tahole tumi order korbe. Dam 300 ba tar beshi
 *    hole chupchap dokan theke beriye ashbe (kono output nei).
 */

if (3 < 10) {
    console.log('I have a smaller value');      // Output: I have a smaller value (3 < 10 true)
}

if (13 < 10) {
    console.log('I have a smaller value');      // Run hobe NA (Karon 13 < 10 false!)
}

var biryaniPrice = 250;

if (biryaniPrice < 300) {
    console.log('mama give me some biryani');   // Output: mama give me some biryani (250 < 300 true)
}


/**
 * ----------------------------------------------------------------------------
 * 2. 'if ... else' STRUCTURE (Dui-mukhi Decision: Hoy Eta, Noyto Oita)
 * ----------------------------------------------------------------------------
 *
 * if(condition) {
 *     execute code if condition above is true
 * }
 * else {
 *     execute code if the condition is false
 * }
 *
 * Golden Rule:
 *  - `if` ar `else` er moddhe JEKONO EKTA block-i run korbe! Duita ekshathe
 *    kokhono run korbe na, abar duitai bad-o porbe na.
 *  - `else` er sathe kono `(condition)` likhte hoy na! Karon `if` mittha holei
 *    automatic `else` kaj kore.
 */

if (5 > 3) {
    console.log('5 is bigger, so IF block executed');   // Eta run hobe (5 > 3 true)
}
else {
    console.log('ELSE block will NOT be executed');     // Eta skip hobe
}


/**
 * 3. REAL-WORLD EXAMPLE & BOUNDARY TRAP (Bazarer Bag & Rickshaw Logic)
 * ----------------------------------------------------------------------------
 * Scenario : Tumi bazar kore bag niye fircho.
 *            - Bag-er ojon 20 kg-er kom (`weight < 20`) hole nije hete nibe.
 *            - Ta na hole (`else`, mane 20 kg ba tar beshi hole) rickshaw nibe.
 *
 * CRITICAL EDGE-CASE TRAP (`weight = 20`):
 *  - Jokhon `weight = 20`, tokhon `20 < 20` check korle output ashe `false`!
 *    Karon 20 ar 20 soman, choto na! Tai `if` block skip hoye `else` block
 *    ('i will rent a rickshaw') run korbe.
 *  - Jদি tumi 20 kg-o nije nite chaite, tahole `weight <= 20` likhte hoto!
 */

var weight = 40;

if (weight < 20) {
    console.log('I will carry it by myself');
}
else {
    console.log('i will rent a rickshaw');      // Output: i will rent a rickshaw (40 < 20 false)
}

// Boundary Check with exact 20:
var bagWeight = 20;

if (bagWeight < 20) {
    console.log('I will carry it by myself');
}
else {
    console.log('i will rent a rickshaw');      // Output: i will rent a rickshaw (20 < 20 false!)
}


/**
 * 4. BONUS REAL-WORLD SOFTWARE EXAMPLES (Apps & Websites)
 * ----------------------------------------------------------------------------
 * A) Daraz / Foodpanda Free Delivery Check:
 *    - Order amount 500 taka ba tar beshi hole delivery charge 0 taka,
 *      na hole 60 taka delivery charge lagbe.
 *
 * B) ATM Booth Cash Withdrawal:
 *    - Account balance-e jothesto taka thakle cash ber hobe, na hole
 *      "Insufficient Balance" dekhabe.
 */

var orderAmount = 450;

if (orderAmount >= 500) {
    console.log('Congrats! You got FREE Delivery.');
}
else {
    console.log('Delivery Charge: 60 Taka');     // Output: Delivery Charge: 60 Taka
}

var accountBalance = 5000;
var withdrawAmount = 3000;

if (withdrawAmount <= accountBalance) {
    console.log('Transaction Successful! Please collect your cash.'); // Output: Transaction Successful!
}
else {
    console.log('Error: Insufficient Balance!');
}