/**
 * ============================================================================
 *                JAVASCRIPT LOOP: DECREMENTAL while LOOP
 * ============================================================================
 *
 * মূল ধারণা:
 * - বড় সংখ্যা থেকে ছোট সংখ্যার দিকে উল্টো (reverse) গণনা করার জন্য
 *   `while` loop-এ decrement (`n--`) ও `>=` / `>` শর্ত ব্যবহার করা হয়।
 * - কাউন্টার variable (`n`) loop-এর বাইরে declare করা থাকায় loop শেষেও এর
 *   চূড়ান্ত মান (exit value) বাইরে থেকে access করা যায়।
 *
 * Syntax:
 *   let n = startValue;
 *   while (n >= endValue) {
 *       console.log(n);
 *       n--;
 *   }
 *
 * Decrement-এর ৩টি সমমানের ফর্ম:
 *   n = n - 1;   /   n -= 1;   /   n--;
 *
 * Iteration Count Formula (inclusive, step = 1):
 *   start - end + 1
 *
 * ============================================================================
 */



/**
 * ============================================================================
 * 1. DECREMENTAL while LOOP (10 TO 0)
 * ============================================================================
 *
 * Dry Run:
 * ----------------------------------------------------------------------------
 * Round | শুরুর n | n >= 0 | Output | n-- এর পরের মান
 * ----------------------------------------------------------------------------
 *   1   |   10    |  true  |   10   |        9
 *   2   |    9    |  true  |    9   |        8
 *   3   |    8    |  true  |    8   |        7
 *   4   |    7    |  true  |    7   |        6
 *   5   |    6    |  true  |    6   |        5
 *   6   |    5    |  true  |    5   |        4
 *   7   |    4    |  true  |    4   |        3
 *   8   |    3    |  true  |    3   |        2
 *   9   |    2    |  true  |    2   |        1
 *  10   |    1    |  true  |    1   |        0
 *  11   |    0    |  true  |    0   |       -1
 *  End  |   -1    |  false |   —    |  loop terminated
 * ----------------------------------------------------------------------------
 *
 * মোট iteration: 11 বার (10 - 0 + 1)।
 * Loop শেষে n-এর মান: -1 (বাইরে console.log(n) করলে -1 পাওয়া যায়)।
 *
 */

let n = 10;
while (n >= 0) {
    console.log(n);
    n--;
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

console.log('Loop শেষে n-এর মান:', n);
// Output: Loop শেষে n-এর মান: -1


/**
 * ============================================================================
 * 2. DECREMENT BY CUSTOM STEP (`n -= 2`: 10 TO 0)
 * ============================================================================
 *
 * - `n--`-এর বদলে `n -= 2` (বা `n = n - 2`) দিলে প্রতি ধাপে ২ করে কমে।
 * - মানগুলো: 10, 8, 6, 4, 2, 0 (মোট 6টি সংখ্যা)।
 * - Exit value: -2 (-2 >= 0 false)।
 *
 */

console.log('\n--- Step Decrement (n -= 2) ---');

let evenDown = 10;
while (evenDown >= 0) {
    console.log(evenDown);
    evenDown -= 2;
}
// Output:
// 10
// 8
// 6
// 4
// 2
// 0


/**
 * ============================================================================
 * 3. COMMON PITFALLS
 * ============================================================================
 *
 * Pitfall A: `n >= 0` রেখে ভুল করে `n++` দেওয়া (Infinite Loop)
 * - `n` 10 থেকে বেড়ে 11, 12, 13... হতে থাকে; শর্ত কখনো false হয় না।
 * - Terminal-এ চলমান loop বন্ধ করতে: Ctrl + C
 *
 * Pitfall B: `n--` লিখতে ভুলে যাওয়া (Infinite Loop)
 * - `n`-এর মান সবসময় 10 থেকে যায়, ফলে `10 >= 0` true থাকে।
 *
 * Pitfall C: `n = 10` রেখে `n <= 0` শর্ত দেওয়া (0 Iteration)
 * - প্রথম চেকই `10 <= 0` -> false; তাই loop body একবারও চলে না।
 *
 * Pitfall D: `console.log(n)`-এর আগে `n--` লেখা (Order Shift)
 * - `10..0`-এর বদলে `9..-1` প্রিন্ট হয় (মোট 11 বারই চলে, মান ১ ঘর নিচে নামে)।
 *
 * Pitfall E: `let n` এর বদলে `const n = 10` লেখা
 * - `n--` reassign করতে গিয়ে `TypeError` দেয়।
 *
 * Pitfall F: `>` বনাম `>=` (Off-by-one)
 * - `n >= 0` -> `0` অন্তর্ভুক্ত (11 বার)।
 * - `n > 0`  -> `0` বাদ পড়ে (`1`-এ থামে, 10 বার)।
 *
 */


/**
 * ============================================================================
 * 4. QUICK REFERENCE: DECREMENTAL while vs DECREMENTAL for
 * ============================================================================
 *
 * ----------------------------------------------------------------------------
 * বিষয়                 | decremental while           | decremental for
 * ----------------------------------------------------------------------------
 * Initialization        | let n = 10; (loop-এর বাইরে) | let i = 10; (header-এ)
 * Condition             | while (n >= 0)              | i >= 0 (2nd part)
 * Decrement             | n--; (loop body-এর ভেতরে)   | i-- (3rd part)
 * Exit value (10..0)    | -1                          | -1
 * Loop শেষে accessible? | হ্যাঁ (`n` বাইরে access হয়)| না (`let i` block-scoped)
 * ----------------------------------------------------------------------------
 *
 * ============================================================================
 * 5. INTERVIEW NOTES
 * ============================================================================
 *
 * Q: What is the value of `n` after `let n = 10; while (n >= 0) { n--; }` runs?
 * A: `-1`. It is accessible outside the loop because `let n` was declared in
 *    the enclosing scope, and `-1` is the first value that makes `n >= 0` false.
 *
 * Q: How does variable scope after a decremental `while` loop differ from a
 *    `for (let i = 10; i >= 0; i--)` loop?
 * A: In the `while` loop, the counter is declared outside and remains
 *    accessible after termination. In the `for` loop, `let i` is block-scoped
 *    to the loop, so accessing `i` outside throws a `ReferenceError`.
 *
 * Q: What gets printed if `n--` is placed before `console.log(n)` when `n`
 *    starts at `10` and the condition is `n >= 0`?
 * A: It prints `9` down to `-1` (11 values), because `n` is decremented before
 *    being logged on every iteration.
 *
 * Q: What happens if you use `while (n <= 10)` with `let n = 10` and `n--`?
 * A: An infinite loop occurs (until numeric precision/underflow limits are
 *    irrelevant here—in practice it runs indefinitely in standard execution),
 *    because decreasing `n` (`9, 8, -1, ...`) keeps `n <= 10` true.
 *
 * ============================================================================
 * END OF DECREMENTAL WHILE LOOP NOTES
 * ============================================================================
 */