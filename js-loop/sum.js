/**
 * ============================================================================
 *                JAVASCRIPT LOOP: SUM OF NUMBERS (while LOOP)
 * ============================================================================
 *
 * মূল ধারণা:
 * - Accumulator Pattern: একটি variable (`sum`) শুরুতে `0` রেখে loop-এর প্রতি
 *   iteration-এ নতুন সংখ্যা যোগ করে মোট যোগফল বের করা।
 * - `sum` variable অবশ্যই loop-এর বাইরে declare করতে হয়, নাহলে প্রতি রাউন্ডে
 *   মান আবার `0`-তে রিসেট হয়ে যাবে।
 *
 * Syntax:
 *   let num = startValue;
 *   let sum = 0;                      // Accumulator variable
 *
 *   while (num <= endValue) {
 *       sum = sum + num;              // অথবা shorthand: sum += num;
 *       num++;
 *   }
 *
 * ============================================================================
 */


/**
 * ============================================================================
 * 1. BASELINE: 1 TO 10 PRINT (sum যোগ করার আগের ধাপ)
 * ============================================================================
 *
 * - শুরুতে শুধু `1` থেকে `10` পর্যন্ত সংখ্যা প্রিন্ট করা হয়েছিল; পরের ধাপে
 *   এর সাথে `sum` accumulator যোগ করা হয়েছে।
 *
 *   // let num = 1;
 *   // while (num <= 10) {
 *   //     console.log(num);
 *   //     num++;
 *   // }
 *
 */


/**
 * ============================================================================
 * 2. SUM OF 1 TO 10 (RUNNING SUM সহ)
 * ============================================================================
 *
 * Step-by-Step Dry Run:
 * ----------------------------------------------------------------------------
 * Round | শুরুর num | num <= 10 | আগের sum | নতুন sum (sum + num) | পরের num
 * ----------------------------------------------------------------------------
 *   1   |     1     |   true    |    0     |     0 + 1  =  1      |    2
 *   2   |     2     |   true    |    1     |     1 + 2  =  3      |    3
 *   3   |     3     |   true    |    3     |     3 + 3  =  6      |    4
 *   4   |     4     |   true    |    6     |     6 + 4  = 10      |    5
 *   5   |     5     |   true    |   10     |    10 + 5  = 15      |    6
 *   6   |     6     |   true    |   15     |    15 + 6  = 21      |    7
 *   7   |     7     |   true    |   21     |    21 + 7  = 28      |    8
 *   8   |     8     |   true    |   28     |    28 + 8  = 36      |    9
 *   9   |     9     |   true    |   36     |    36 + 9  = 45      |   10
 *  10   |    10     |   true    |   45     |    45 + 10 = 55      |   11
 *  End  |    11     |   false   |   55     |  loop terminated     |   11
 * ----------------------------------------------------------------------------
 *
 * Loop শেষে local variable state (VS Code Debug pane অনুযায়ী):
 * - num : 11
 * - sum : 55
 *
 */

console.log('--- 1. Sum of 1 to 10 (Running Total) ---');

let num = 1;
let sum = 0;

while (num <= 10) {
    console.log(num);
    sum = sum + num;
    console.log('sum:', sum);
    num++;
}
// Output:
// 1
// sum: 1
// 2
// sum: 3
// 3
// sum: 6
// 4
// sum: 10
// 5
// sum: 15
// 6
// sum: 21
// 7
// sum: 28
// 8
// sum: 36
// 9
// sum: 45
// 10
// sum: 55


/**
 * ============================================================================
 * 3. FINAL SUM OUTSIDE LOOP & SHORTHAND (`+=`)
 * ============================================================================
 *
 * - `console.log()` loop-এর ভেতরে রাখলে প্রতি ধাপের running sum দেখা যায়।
 * - শুধু চূড়ান্ত যোগফল একবার দেখতে `console.log()` loop-এর বাইরে রাখতে হয়।
 * - `sum = sum + num;` এর সংক্ষিপ্ত রূপ: `sum += num;`
 * - গণিতের সূত্র দিয়ে যাচাই (1 থেকে n পর্যন্ত): n * (n + 1) / 2
 *   -> 10 * 11 / 2 = 55
 *
 */

console.log('\n--- 2. Final Sum Only (Outside Loop) ---');

let i = 1;
let total = 0;

while (i <= 10) {
    total += i;
    i++;
}

console.log('Final sum (1 to 10):', total);
// Output: Final sum (1 to 10): 55


/**
 * ============================================================================
 * 4. COMMON PITFALLS
 * ============================================================================
 *
 * Pitfall A: `let sum = 0;` loop-এর ভেতরে লেখা
 * - প্রতিবার loop ঘুরলে `sum` নতুন করে `0` হয়ে যায়; ফলে আগের যোগফল হারিয়ে
 *   যায় এবং শেষ ধাপে শুধু শেষ সংখ্যাটি (`10`) পাওয়া যায়।
 *
 *   // ভুল পদ্ধতি:
 *   // let k = 1;
 *   // while (k <= 10) {
 *   //     let badSum = 0;
 *   //     badSum = badSum + k;   // প্রতিবার 0 + k হয়
 *   //     k++;
 *   // }
 *
 * Pitfall B: যোগ করার সময় `sum = 0` এর বদলে `let sum;` রাখা
 * - Initialize না করলে `sum` থাকে `undefined`।
 * - `undefined + 1` এর ফলাফল হয় `NaN` (Not a Number)।
 *
 * Pitfall C: `num++` এর আগে না পরে যোগ করা
 * - `sum = sum + num;` এর আগে `num++` দিলে `1` বাদ পড়ে এবং `11` যোগ হয়ে যায়
 *   (মোট যোগফল `55` এর বদলে `65` আসে)।
 *
 */


/**
 * ============================================================================
 * 5. QUICK REFERENCE TABLE
 * ============================================================================
 *
 * ----------------------------------------------------------------------------
 * বিষয়                  | বিবরণ / উদাহরণ
 * ----------------------------------------------------------------------------
 * Accumulator init        | let sum = 0; (loop-এর বাইরে; যোগের identity = 0)
 * Update expression       | sum = sum + num;  অথবা  sum += num;
 * Running sum log         | console.log('sum:', sum); (loop-এর ভেতরে)
 * Final sum log           | console.log('sum:', sum); (loop-এর বাইরে)
 * Loop শেষে num (1..10)   | 11 (11 <= 10 false হওয়ায় থামে)
 * Loop শেষে sum (1..10)   | 55
 * ----------------------------------------------------------------------------
 *
 * ============================================================================
 * 6. INTERVIEW NOTES
 * ============================================================================
 *
 * Q: Why must the accumulator variable (`sum = 0`) be declared outside the
 *    loop?
 * A: If declared inside, it resets to 0 on every iteration instead of
 *    preserving the cumulative total across iterations.
 *
 * Q: What happens if `let sum;` is left uninitialized before `sum = sum + num`?
 * A: Adding a number to `undefined` produces `NaN`, and every subsequent
 *    addition stays `NaN`.
 *
 * Q: What are the final values of `num` and `sum` when the `1 <= 10` loop exits?
 * A: `num` is `11` (the first value that makes `num <= 10` false) and `sum`
 *    is `55`.
 *
 * Q: What is the difference between logging `sum` inside vs outside the loop?
 * A: Logging inside prints the running total on each iteration; logging
 *    outside prints only the final total once the loop finishes.
 *
 * ============================================================================
 * END OF SUM LOOP NOTES
 * ============================================================================
 */