/**
 * ============================================================================
 *                JAVASCRIPT LOOP: SUM OF NUMBERS (for LOOP)
 * ============================================================================
 *
 * মূল ধারণা:
 * - Accumulator Pattern: loop-এর বাইরে একটি variable (`sum`) `0` দিয়ে
 *   initialize করে প্রতিটি iteration-এ `i` যোগ করলে মোট যোগফল পাওয়া যায়।
 * - `for` loop ব্যবহার করলে counter initialization (`let i = 11`), condition
 *   (`i <= 20`), এবং increment (`i++`) এক লাইনেই থাকে।
 *
 * Syntax:
 *   let sum = 0;
 *   for (let i = startValue; i <= endValue; i++) {
 *       sum = sum + i;              // shorthand: sum += i;
 *   }
 *   console.log(sum);               // loop শেষে চূড়ান্ত যোগফল
 *
 * ============================================================================
 */


/**
 * ============================================================================
 * 1. SUM OF NUMBERS FROM 11 TO 20
 * ============================================================================
 *
 * Dry Run:
 * ----------------------------------------------------------------------------
 * Round |  i  | i <= 20 | আগের sum | নতুন sum (sum + i) | log(i) | পরের i
 * ----------------------------------------------------------------------------
 *   1   |  11 |  true   |    0     |    0 + 11  =  11   |   11   |   12
 *   2   |  12 |  true   |   11     |   11 + 12  =  23   |   12   |   13
 *   3   |  13 |  true   |   23     |   23 + 13  =  36   |   13   |   14
 *   4   |  14 |  true   |   36     |   36 + 14  =  50   |   14   |   15
 *   5   |  15 |  true   |   50     |   50 + 15  =  65   |   15   |   16
 *   6   |  16 |  true   |   65     |   65 + 16  =  81   |   16   |   17
 *   7   |  17 |  true   |   81     |   81 + 17  =  98   |   17   |   18
 *   8   |  18 |  true   |   98     |   98 + 18  = 116   |   18   |   19
 *   9   |  19 |  true   |  116     |  116 + 19  = 135   |   19   |   20
 *  10   |  20 |  true   |  135     |  135 + 20  = 155   |   20   |   21
 *  End  |  21 |  false  |  155     |  loop terminated   |   —    |   —
 * ----------------------------------------------------------------------------
 *
 * গণিতের সূত্র দিয়ে যাচাই (Arithmetic Series):
 * - পদসংখ্যা (n) = end - start + 1 = 20 - 11 + 1 = 10
 * - যোগফল        = n * (first + last) / 2 = 10 * (11 + 20) / 2 = 155
 *
 */

let sum = 0;

for (let i = 11; i <= 20; i++) {
    sum = sum + i;
    console.log(i);
}

console.log('sum of numbers from 11 to 20 is', sum);
// Output:
// 11
// 12
// 13
// 14
// 15
// 16
// 17
// 18
// 19
// 20
// sum of numbers from 11 to 20 is 155


/**
 * ============================================================================
 * 2. SHORTHAND (`+=`) — শুধু চূড়ান্ত যোগফল
 * ============================================================================
 *
 * - `sum = sum + i;` এর সংক্ষিপ্ত রূপ `sum += i;`।
 * - প্রতিটি সংখ্যা প্রিন্ট না করে শুধু চূড়ান্ত ফলাফল চাইলে loop-এর ভেতরের
 *   `console.log(i)` বাদ দেওয়া যায়।
 *
 */

console.log('\n--- Shorthand (+=) Example ---');

let total = 0;

for (let i = 11; i <= 20; i++) {
    total += i;
}

console.log('total (11 to 20):', total);
// Output: total (11 to 20): 155


/**
 * ============================================================================
 * 3. COMMON PITFALLS
 * ============================================================================
 *
 * Pitfall A: `let sum = 0;` loop-এর ভেতরে declare করা
 * - প্রতি iteration-এ `sum` নতুন করে `0` হয়ে যায়; আগের যোগফল থাকে না এবং
 *   loop-এর বাইরে `sum` access করতে গেলে ReferenceError আসে।
 *
 * Pitfall B: `let sum;` মান না দিয়ে (uninitialized) রাখা
 * - `sum`-এর প্রাথমিক মান থাকে `undefined`; ফলে `undefined + 11` হয় `NaN`
 *   এবং পরের সব যোগফলও `NaN` থেকে যায়।
 *
 * Pitfall C: `console.log(sum)` loop-এর ভেতরে বনাম বাইরে রাখা
 * - ভেতরে রাখলে প্রতিটি iteration-এর running sum প্রিন্ট হয় (`11, 23, 36...`)।
 * - বাইরে রাখলে loop শেষে শুধু চূড়ান্ত যোগফল (`155`) একবার প্রিন্ট হয়।
 *
 * Pitfall D: `let i` loop-এর বাইরে ব্যবহার করা
 * - `let` block-scoped হওয়ায় loop শেষ হওয়ার পর বাইরে `console.log(i)`
 *   লিখলে ReferenceError দেয়।
 *
 * Pitfall E: `const sum = 0;` ব্যবহার করা
 * - `sum = sum + i` করতে গেলে reassign হয় বলে TypeError দেয়।
 *
 */


/**
 * ============================================================================
 * 4. QUICK REFERENCE TABLE
 * ============================================================================
 *
 * ----------------------------------------------------------------------------
 * বিষয়                  | বিবরণ / উদাহরণ
 * ----------------------------------------------------------------------------
 * Accumulator init        | let sum = 0; (loop-এর বাইরে)
 * Update expression       | sum = sum + i;  অথবা  sum += i;
 * Iteration count (11..20)| 10 বার (20 - 11 + 1)
 * Exit condition value    | i = 21 (21 <= 20 false)
 * Final sum (11..20)      | 155
 * Formula (any range)     | n * (start + end) / 2, যেখানে n = end - start + 1
 * ----------------------------------------------------------------------------
 *
 * ============================================================================
 * 5. INTERVIEW NOTES
 * ============================================================================
 *
 * Q: Why is `sum` declared with `let` outside the `for` loop instead of
 *    inside it or with `const`?
 * A: It must be declared outside so its value persists across iterations
 *    instead of resetting to `0` each time, and with `let` because `sum` is
 *    reassigned on every iteration (`const` throws a TypeError).
 *
 * Q: What happens if `let sum;` is not initialized to `0` before summing?
 * A: Its initial value is `undefined`. Adding a number to `undefined` yields
 *    `NaN`, so the accumulated result stays `NaN`.
 *
 * Q: How can you compute the sum from 11 to 20 in O(1) time without a loop?
 * A: Using the arithmetic series formula `n * (first + last) / 2`, where
 *    `n = 20 - 11 + 1 = 10`: `10 * (11 + 20) / 2 = 155`.
 *
 * Q: What happens if you log `i` after `for (let i = 11; i <= 20; i++) { ... }`?
 * A: A `ReferenceError` is thrown because `let` is block-scoped to the loop.
 *
 * ============================================================================
 * END OF FOR-SUM LOOP NOTES
 * ============================================================================
 */