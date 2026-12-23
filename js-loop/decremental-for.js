/**
 * ============================================================================
 *        JAVASCRIPT LOOP: INCREMENTAL & DECREMENTAL for LOOP
 * ============================================================================
 *
 * মূল ধারণা:
 * - Incremental Loop : ছোট সংখ্যা থেকে বড় সংখ্যার দিকে যায় (`i++`, `<` / `<=`)।
 * - Decremental Loop : বড় সংখ্যা থেকে ছোট সংখ্যার দিকে যায় (`i--`, `>` / `>=`)।
 *
 * Syntax:
 *   // Incremental (ছোট -> বড়)
 *   for (let i = start; i <= end; i++) {
 *       console.log(i);
 *   }
 *
 *   // Decremental (বড় -> ছোট)
 *   for (let i = start; i >= end; i--) {
 *       console.log(i);
 *   }
 *
 * Decrement-এর ৩টি সমমানের ফর্ম:
 *   i = i - 1;   /   i -= 1;   /   i--;
 *
 * Iteration Count Formula (inclusive, step = 1):
 * - Incremental : end - start + 1
 * - Decremental : start - end + 1
 *
 * ============================================================================
 */


/**
 * ============================================================================
 * 1. INCREMENTAL for LOOP (0 TO 10)
 * ============================================================================
 *
 * Trace:
 * - শুরু: `i = 0`, প্রতিবার `1` করে বাড়ে (`i++`)
 * - মানগুলো: `0, 1, 2, ..., 10` (মোট 11টি সংখ্যা: `10 - 0 + 1`)
 * - থামার মান (exit value): `11` (`11 <= 10` false)
 *
 */

console.log('--- 1. Incremental Loop (0 to 10) ---');

// incremental loop
for (let i = 0; i <= 10; i++) {
    console.log(i);
}
// Output:
// 0
// 1
// 2
// 3
// 4
// 5
// 6
// 7
// 8
// 9
// 10


/**
 * ============================================================================
 * 2. DECREMENTAL for LOOP (10 TO 0)
 * ============================================================================
 *
 * Dry Run:
 * ----------------------------------------------------------------------------
 * Round | শুরুর i | i >= 0 | Output | i-- এর পরের মান
 * ----------------------------------------------------------------------------
 *   1   |   10    |  true  |   10   |        9
 *   2   |    9    |  true  |    9   |        8
 *   3   |    8    |  true  |    8   |        7
 *   ... |   ...   |  true  |  ...   |       ...
 *  10   |    1    |  true  |    1   |        0
 *  11   |    0    |  true  |    0   |       -1
 *  End  |   -1    |  false |   —    |  loop terminated
 * ----------------------------------------------------------------------------
 *
 * মোট iteration: 11 বার (`10 - 0 + 1`)।
 *
 */

console.log('\n--- 2. Decremental Loop (10 to 0) ---');

// decremental for loop
for (let i = 10; i >= 0; i--) {
    console.log(i);
}

// Output:
// 10
// 9
// 8
// 7
// 6
// 5
// 4
// 3
// 2
// 1
// 0


/**
 * ============================================================================
 * 3. DECREMENTAL for LOOP (20 TO 11)
 * ============================================================================
 *
 * Trace:
 * - শুরু: `i = 20`, শর্ত: `i >= 11`, আপডেট: `i--`
 * - মানগুলো: `20, 19, 18, 17, 16, 15, 14, 13, 12, 11` (মোট 10টি: `20 - 11 + 1`)
 * - থামার মান (exit value): `10` (`10 >= 11` false)
 *
 */

console.log('\n--- 3. Decremental Loop (20 to 11) ---');

for (let i = 20; i >= 11; i--) {
    console.log(i);
}
// Output:
// 20
// 19
// 18
// 17
// 16
// 15
// 14
// 13
// 12
// 11


/**
 * ============================================================================
 * 4. COMMON PITFALLS (CONDITION DIRECTION & UPDATE)
 * ============================================================================
 *
 * Pitfall A: `i <= 10` রেখে `i--` দেওয়া (Infinite Loop)
 * - `i` 10 থেকে শুরু হয়ে 9, 8, 0, -1, -2... করে কমতে থাকে।
 * - প্রতিটি মানই `<= 10` হওয়ায় শর্ত কখনো `false` হয় না।
 * - Terminal-এ চললে বন্ধ করতে: `Ctrl + C`
 *
 *   // ভুল (Infinite Loop — comment করা রাখা হয়েছে):
 *   // for (let i = 10; i <= 10; i--) {
 *   //     console.log(i);
 *   // }
 *
 * Pitfall B: `i <= 0` রেখে `i = 10` থেকে শুরু করা (Empty Output / 0 Iteration)
 * - প্রথম চেকই `10 <= 0` -> `false` হয়।
 * - ফলে loop body একবারও চলে না এবং কোনো output প্রিন্ট হয় না।
 *
 *   // ভুল (কোনো output আসবে না):
 *   // for (let i = 10; i <= 0; i--) {
 *   //     console.log(i);
 *   // }
 *
 * Pitfall C: `i >= 0` রেখে `i++` দেওয়া (Infinite Loop)
 * - `10` থেকে বাড়তে থাকায় (11, 12, 13...) শর্ত সবসময় `true` থাকে।
 *
 * Pitfall D: `>` বনাম `>=` (Off-by-one)
 * - `i >= 0` -> `0` অন্তর্ভুক্ত (11 বার চলে)।
 * - `i > 0`  -> `0` বাদ পড়ে (`1`-এ থামে, 10 বার চলে)।
 *
 * Pitfall E: `let`-এর বদলে `const` দেওয়া
 * - `i--` variable reassign করে বলে `TypeError` দেয়।
 *
 */


/**
 * ============================================================================
 * 5. QUICK REFERENCE TABLE
 * ============================================================================
 *
 * ----------------------------------------------------------------------------
 * ধরন           | Start | Condition | Update | Output Range    | মোট | Exit
 * ----------------------------------------------------------------------------
 * Incremental    |   0   |  i <= 10  |  i++   | 0, 1, ..., 10   |  11 |  11
 * Decremental    |  10   |  i >= 0   |  i--   | 10, 9, ..., 0   |  11 |  -1
 * Decremental    |  20   |  i >= 11  |  i--   | 20, 19, ..., 11 |  10 |  10
 * Pitfall (Inf.) |  10   |  i <= 10  |  i--   | 10, 9, 8, -1... | Inf |  —
 * Pitfall (0x)   |  10   |  i <= 0   |  i--   | (no output)     |   0 |  10
 * ----------------------------------------------------------------------------
 *
 * ============================================================================
 * 6. INTERVIEW NOTES
 * ============================================================================
 *
 * Q: What happens in `for (let i = 10; i <= 10; i--) { console.log(i); }`?
 * A: It becomes an infinite loop because `i` starts at `10` and keeps
 *    decreasing (`9, 8, ..., -1, ...`), so `i <= 10` never evaluates to false.
 *
 * Q: What is the output of `for (let i = 10; i <= 0; i--) { console.log(i); }`?
 * A: Nothing is printed (0 iterations). The condition `10 <= 0` is false on
 *    the initial check, so the loop body never executes.
 *
 * Q: At what value of `i` does `for (let i = 10; i >= 0; i--)` terminate?
 * A: `-1`, because `0` is the last value that satisfies `i >= 0`, and after
 *    decrementing once more, `-1 >= 0` evaluates to false. (Since `let i` is
 *    block-scoped, `i` is not accessible outside the loop.)
 *
 * Q: How do you loop backward through an array `arr` using a decremental loop?
 * A: Start at `arr.length - 1`, continue while `i >= 0`, and decrement with
 *    `i--`: `for (let i = arr.length - 1; i >= 0; i--) { ... }`.
 *
 * ============================================================================
 * END OF DECREMENTAL FOR LOOP NOTES
 * ============================================================================
 */