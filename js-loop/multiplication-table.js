/**
 * ============================================================================
 *       JAVASCRIPT LOOP TASK: MULTIPLICATION TABLE OF 5 (while & for)
 * ============================================================================
 *
 * Task Statement:
 * - "As Ersa is learning now, she wants to explore more and more. Tell Ersa
 *    to generate a multiplication table for number 5"
 *
 * মূল ধারণা:
 * - নির্দিষ্ট একটি সংখ্যা (`number = 5`) স্থির রেখে গুণক (`i`) `1` থেকে `10`
 *   পর্যন্ত loop চালিয়ে প্রতি ধাপে `number * i` হিসাব ও ফরম্যাট করে প্রিন্ট করা।
 * - `number` পরিবর্তিত হয় না বলে `const`, আর `i` প্রতি iteration-এ পরিবর্তিত
 *   হয় বলে `let` ব্যবহৃত হয়।
 *
 * Syntax (while Loop):
 *   const number = 5;
 *   let i = 1;
 *   while (i <= 10) {
 *       const result = number * i;
 *       console.log(`${number} x ${i} = ${result}`);
 *       i++;
 *   }
 *
 * ============================================================================
 */


/**
 * ============================================================================
 * 1. MULTIPLICATION TABLE OF 5 (while LOOP)
 * ============================================================================
 *
 * Dry Run:
 * ----------------------------------------------------------------------------
 * Round | i  | i <= 10 | result (5 * i) | Output       | i++ এর পরের মান
 * ----------------------------------------------------------------------------
 *   1   | 1  |  true   |       5        | 5 x 1 = 5    |       2
 *   2   | 2  |  true   |      10        | 5 x 2 = 10   |       3
 *   3   | 3  |  true   |      15        | 5 x 3 = 15   |       4
 *   4   | 4  |  true   |      20        | 5 x 4 = 20   |       5
 *   5   | 5  |  true   |      25        | 5 x 5 = 25   |       6
 *   6   | 6  |  true   |      30        | 5 x 6 = 30   |       7
 *   7   | 7  |  true   |      35        | 5 x 7 = 35   |       8
 *   8   | 8  |  true   |      40        | 5 x 8 = 40   |       9
 *   9   | 9  |  true   |      45        | 5 x 9 = 45   |      10
 *  10   | 10 |  true   |      50        | 5 x 10 = 50  |      11
 *  End  | 11 |  false  |       —        | terminated   |      11
 * ----------------------------------------------------------------------------
 *
 * মোট iteration: 10 বার (`10 - 1 + 1`)।
 * Loop শেষে `i`-এর মান: `11` (`while`-এর বাইরে declare করা থাকায় accessible)।
 *
 */

console.log('--- 1. Multiplication Table of 5 (while Loop) ---');

const number = 5;
let i = 1;

while (i <= 10) {
    const result = number * i;
    console.log(`${number} x ${i} = ${result}`);
    i++;
}
// Output:
// 5 x 1 = 5
// 5 x 2 = 10
// 5 x 3 = 15
// 5 x 4 = 20
// 5 x 5 = 25
// 5 x 6 = 30
// 5 x 7 = 35
// 5 x 8 = 40
// 5 x 9 = 45
// 5 x 10 = 50

console.log('Loop শেষে i-এর মান:', i);
// Output: Loop শেষে i-এর মান: 11


/**
 * ============================================================================
 * 2. SAME TASK WITH for LOOP (বিকল্প ফর্ম)
 * ============================================================================
 *
 * - একই লজিক `for` loop-এ লিখলে initialization, condition ও increment এক
 *   লাইনে থাকে।
 * - উপরের `i`-এর সাথে নাম conflict এড়াতে এখানে `j` ব্যবহার করা হয়েছে।
 *
 */

console.log('\n--- 2. Multiplication Table of 5 (for Loop) ---');

for (let j = 1; j <= 10; j++) {
    console.log(`${number} x ${j} = ${number * j}`);
}
// Output: 5 x 1 = 5 ... 5 x 10 = 50


/**
 * ============================================================================
 * 3. OUTPUT FORMATTING ALTERNATIVES
 * ============================================================================
 *
 * একই আউটপুট (`5 x 1 = 5`) পাওয়ার ৩টি প্রচলিত পদ্ধতি:
 *
 * 1) Template Literal (ES6 — আধুনিক ও পাঠযোগ্য):
 *    console.log(`${number} x ${i} = ${result}`);
 *
 * 2) String Concatenation (`+`):
 *    console.log(number + ' x ' + i + ' = ' + result);
 *
 * 3) Multiple Arguments (comma `,` — নিজেই মাঝে স্পেস বসায়):
 *    console.log(number, 'x', i, '=', result);
 *
 */


/**
 * ============================================================================
 * 4. COMMON PITFALLS
 * ============================================================================
 *
 * Pitfall A: `i = 0` থেকে শুরু করা
 * - `5 x 0 = 0` সহ ১১টি লাইন আসে; সাধারণ নামতা `1` থেকে `10` পর্যন্ত হয়।
 *
 * Pitfall B: `i < 10` শর্ত দেওয়া (Off-by-one)
 * - `5 x 9 = 45`-এ থেমে যায়, `5 x 10 = 50` বাদ পড়ে।
 *
 * Pitfall C: `i++` বাদ দেওয়া (Infinite Loop)
 * - `i`-এর মান `1`-ই থেকে যায়, তাই `5 x 1 = 5` অনন্তকাল প্রিন্ট হতে থাকে।
 * - Terminal-এ বন্ধ করতে: `Ctrl + C`
 *
 * Pitfall D: `const i = 1;` ব্যবহার করা
 * - `i++` variable reassign করে বলে `TypeError` দেয়।
 *
 * Pitfall E: Template Literal-এ quote চিহ্ন ভুল করা
 * - `${...}` শুধু backtick (`` ` ` ``)-এর ভেতরে কাজ করে; single (`' '`) বা
 *   double (`" "`) quote দিলে লেখাটি হুবহু `${number}` আকারে প্রিন্ট হয়।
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
 * Base number            | const number = 5; (অপরিবর্তনীয়)
 * Counter                | let i = 1; (1 থেকে 10)
 * Condition              | i <= 10 (10 অন্তর্ভুক্ত করতে <=)
 * Calculation            | const result = number * i;
 * Output format          | `${number} x ${i} = ${result}` (backtick আবশ্যক)
 * Total iterations       | 10 (5 x 1 থেকে 5 x 10)
 * Exit value (while)     | i = 11 (বাইরে accessible)
 * Exit value (for let j) | j = 11 (block-scoped, বাইরে ReferenceError)
 * ----------------------------------------------------------------------------
 *
 * ============================================================================
 * 6. INTERVIEW NOTES
 * ============================================================================
 *
 * Q: Why does `const result = number * i;` inside the loop not throw a
 *    `TypeError`?
 * A: Each loop iteration creates a new block scope with a fresh `result`
 *    binding; the variable is initialized once per iteration rather than
 *    reassigned.
 *
 * Q: Why does `'${number} x ${i} = ${result}'` fail to interpolate variables?
 * A: Interpolation with `${...}` only works inside template literals delimited
 *    by backticks (`` ` ``). Single or double quotes treat `${...}` as plain
 *    text.
 *
 * Q: How do you turn this solution into a reusable table generator for any
 *    number?
 * A: Change `const number = 5;` to another value (or accept `number` as a
 *    function parameter in the upcoming Functions module) without modifying
 *    the loop logic.
 *
 * ============================================================================
 * END OF MULTIPLICATION TABLE NOTES
 * ============================================================================
 */