/**
 * ============================================================================
 *       JAVASCRIPT NESTED CONDITIONS (if-else ER VITORE AREKTA if-else)
 * ============================================================================
 * Concept: Jokhon ekta `if` othoba `else` block-er VITORE amra arekta notun
 *          `if-else` condition likhi, tokhon shetake 'Nested Condition' bole.
 *          (Banglay: Ekta box-er vitore arekta choto box rakha).
 *
 * Real-World Analogy (Multi-Layer Security Gate / Bank Vault):
 *  - Mone koro tumi ekta VIP building-e dhukbe:
 *    1. Main Gate-e check korbe: Tomar kache ID card ache ki na?
 *       - Jodi NA thake -> Direct gate theke ferot pathabe (`else`).
 *       - Jodi THAKE -> Vitore dhukte dibe, ar VITORE giye 2nd gate-e abar
 *         check korbe: Tomar VIP pass ache ki na?
 *  - Eivabe ekta shorto pass korar por vitore giye arekta shorto check korai
 *    hocche Nested `if-else`!
 * ============================================================================
 */


/**
 * 1. VIDEO EXAMPLE: FRIEND'S POCKET MONEY CHECK (Nested inside 'else')
 * ----------------------------------------------------------------------------
 * How JS Executes This Step-by-Step:
 *  - Outer `if (money > 300)`:
 *      Prothome JS check korbe taka 300-er beshi ki na. Beshi hole `'bro you are
 *      rich!!!'` print kore puro code shesh kore dibe (nicher `else`-e ar jabe na).
 *  - Outer `else` (Mane taka 300 ba tar kom):
 *      Jodi 300-er beshi NA hoy, tokhon JS outer `else`-er vitore dhukbe.
 *      Shekhane giye abar notun kore check korbe: `if (money > 100)`!
 *  - Inner `else` (Mane taka 100 ba tar kom):
 *      100-er beshi-o na hole aro vitore dhuke check korbe: `if (money > 0)`!
 *      Ar 0 ba negative hole shobar shesher `else` run korbe.
 */

const money = 500;

if (money > 300) {
    console.log('bro you are rich!!!');
}
else {
    if (money > 100) {
        console.log('tui gorib o na boro lok o na');
    }
    else {
        if (money > 0) {
            console.log('dosto kola kha.calcium bara');
        }
        else {
            console.log('tui amar bondhu na. ');
        }
    }
}


/**
 * DRY RUN (Different Value Diye Test Korle Ki Output Ashbe?):
 * ----------------------------------------------------------------------------
 *  - `money = 500` --> Outer `if (500 > 300)` true  --> 'bro you are rich!!!'
 *  - `money = 200` --> Outer `if` false -> Outer `else` -> Inner `if (200 > 100)` true
 *                      --> 'tui gorib o na boro lok o na'
 *  - `money = 50`  --> Outer `if` false -> `money > 100` false -> `if (50 > 0)` true
 *                      --> 'dosto kola kha.calcium bara'
 *  - `money = 0`   --> Shob `if` false -> Shobar shesher `else`
 *                      --> 'tui amar bondhu na. '
 */


/**
 * 2. REAL-WORLD SOFTWARE EXAMPLE: RIDE-SHARING APP (UBER / PATHAO BOOKING)
 * ----------------------------------------------------------------------------
 * Scenario: User app-e "Confirm Ride" button-e click korlo. System 3-ta
 *           dhape nested condition check kore ride confirm korbe:
 *           - Step 1: User-er account login & verified ache ki na?
 *           - Step 2: Verified hole, wallet-e ride vara (250 taka) ache ki na?
 *           - Step 3: Vara thakle, kachakachi kono rider/driver free ache ki na?
 */

const isAccountVerified = true;
const walletBalance = 300;
const rideFare = 250;
const isDriverAvailable = false;

console.log("\n--- Ride Booking System Check ---");

if (isAccountVerified === true) {
    // Gate 1 Passed: User verified! Ebar Gate 2 (Balance) check korbo:
    if (walletBalance >= rideFare) {
        // Gate 2 Passed: Balance ache! Ebar Gate 3 (Driver) check korbo:
        if (isDriverAvailable === true) {
            console.log("Ride Confirmed! Your rider is on the way.");
        }
        else {
            console.log("Sorry, all riders are busy right now. Try again."); // Eta run hobe
        }
    }
    else {
        console.log("Insufficient wallet balance! Please add money.");
    }
}
else {
    console.log("Access Denied! Please verify your NID/Phone first.");
}


/**
 * 3. PRO CODING TIP (CLEAN CODE HABIT):
 * ----------------------------------------------------------------------------
 *  - Video-r 1st example-ta (`money > 300`, `money > 100`, `money > 0`) amra
 *    chaile `else if` ladder diye aro soja ar flat vabe likhte partam!
 *  - Nested `if-else` tokhon-i use korbe jokhon ekta condition-er upore
 *    porer condition-ta 100% nirvorshil (dependent) hoy—jemon uporer
 *    Uber/Pathao example-ta (Account verified na hole balance check korar
 *    kono mane-i hoy na!).
 *  - 3-4 level-er beshi nested `if-else` likhle code porte koshto hoy
 *    (etake programmers-ra "Pyramid of Doom" bole), tai proyojon chara
 *    beshi vitore dhukabe na.
 */