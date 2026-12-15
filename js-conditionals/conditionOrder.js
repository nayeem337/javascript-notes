/**
 * ============================================================================
 *     REAL-WORLD MULTI-LEVEL EXAMPLE: RESTAURANT AGE-BASED DISCOUNT SYSTEM
 * ============================================================================
 * Scenario (Buffet Restaurant Pricing Policy):
 *  - Regular Buffet Price : 500 Taka
 *  - Baccha (12 bochor ba tar kom: `age <= 12`)      -> Ekdom FREE! (0 Taka)
 *  - Senior Citizen (60+ bochor: `age >= 60`)        -> 50% Discount (250 Taka)
 *  - Middle-Aged (50 to 59 bochor: `age >= 50`)      -> 25% Discount (375 Taka)
 *  - 40+ Customer (40 to 49 bochor: `age >= 40`)     -> 10% Discount (450 Taka)
 *  - Baki shobai (13 theke 39 bochor)                -> Full Price (500 Taka)
 *
 * CRITICAL INTERVIEW & LOGIC TRAP (CONDITION ORDER MATTERS!):
 *  - Kheyal koro: Amra `age >= 60`-ke age likhechi, tarpor `age >= 50`, tarpor
 *    `age >= 40`!
 *  - Keno? Mone koro ekjon customer-er boyosh `65` bochor. Tumi jodi vul kore
 *    `else if (age >= 40)` upore likhte, tahole `65 >= 40` prothom-ei `true`
 *    hoye jeto! Tokhon oi 65 bochorer murubbi 50% discount-er bodole matro 10%
 *    discount peten, ar JS nicher `age >= 60` check-i korto na!
 *  - Golden Rule: Boro range / strict condition (`>= 60`) shob somoy upore
 *    rakhbe, ar choto condition (`>= 50`, `>= 40`) niche rakhbe.
 * ============================================================================
 */

const age = 17;
const price = 500;

if (age <= 12) {
    // 12 bochor ba tar kom boyoshi bacchader jonno khabar free
    console.log('You can eat for free');
}
else if (age >= 60) {
    // 60 ba tar beshi boyosh hole 50% discount
    const discount = price * 50 / 100;
    const payAmount = price - discount;
    console.log("50% Senior Discount! Pay:", payAmount);
}
else if (age >= 50) {
    // 50 theke 59 bochor boyosh hole 25% discount
    const discount = price * 25 / 100;
    const payAmount = price - discount;
    console.log("25% Discount! Pay:", payAmount);
}
else if (age >= 40) {
    // 40 theke 49 bochor boyosh hole 10% discount
    const discount = price * 10 / 100;
    const payAmount = price - discount;
    console.log("10% Discount! Pay:", payAmount);
}
else {
    // 13 theke 39 bochor boyosh hole kono discount nei
    console.log("Regular Price:", price);                   // Output: 500 (Jehetu age = 17)
}