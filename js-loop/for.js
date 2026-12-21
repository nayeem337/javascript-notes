/**
 * ============================================================================
 *                         JAVASCRIPT LOOP: for LOOP
 * ============================================================================
 *
 * মূল ধারণা:
 * - নির্দিষ্ট সংখ্যক বার কোনো কোড ব্লক চালানোর জন্য `for` loop ব্যবহৃত হয়।
 * - `while` loop-এ যে তিনটি অংশ আলাদা লাইনে থাকে (variable declaration,
 *   condition, variable change), `for` loop সেগুলোকে একই লাইনে রাখে।
 *
 * General Syntax:
 *   for (first part ; second part ; third part) {
 *       loop statement
 *   }
 *
 *   for (expression 1 ; expression 2 ; expression 3) {
 *       // statement 1;
 *       // statement 2;
 *   }
 *
 * তিনটি অংশের কাজ:
 * 1. expression 1 (Initialization)       : loop variable ঘোষণা (একবারই চলে)।
 * 2. expression 2 (Condition)            : প্রতি iteration-এর আগে শর্ত চেক।
 * 3. expression 3 (Increment / Decrement): body শেষ হওয়ার পর variable আপডেট।
 *
 * Execution Order (1 -> 2 -> 3 -> 4 -> আবার 2):
 * 1. variable declaration (যেমন: let num = 0)
 * 2. loop condition চেক (যেমন: num < 5) — false হলে loop শেষ
 * 3. loop body / statement execute
 * 4. increment / decrement (যেমন: num++) -> আবার ধাপ 2-তে ফেরা
 *
 * ============================================================================
 */


/**
 * ============================================================================
 * 1. while LOOP COMPARISON (আগের ফর্ম থেকে for-এ রূপান্তর)
 * ============================================================================
 *
 * - একই কাজ `while` loop-এ ৩টি আলাদা জায়গায় লিখতে হয়।
 * - (দুটি উদাহরণ একসাথে রান করতে এখানে `whileNum` নেওয়া হয়েছে; স্ক্রিনশটে
 *   মূল নাম ছিল `num`।)
 *
 */

console.log('--- 1. Equivalent while Loop ---');

let whileNum = 0; // loop variable
while (whileNum < 5) { // loop condition
    console.log(whileNum); // loop statement
    whileNum++; // loop variable change
}
// Output:
// 0
// 1
// 2
// 3
// 4


/**
 * ============================================================================
 * 2. BASIC for LOOP (0 TO 4)
 * ============================================================================
 *
 * Dry Run:
 * ----------------------------------------------------------------------------
 * Round | শুরুর num | num < 5 | Output | num++ এর পরের মান
 * ----------------------------------------------------------------------------
 *   1   |     0     |  true   |   0    |        1
 *   2   |     1     |  true   |   1    |        2
 *   3   |     2     |  true   |   2    |        3
 *   4   |     3     |  true   |   3    |        4
 *   5   |     4     |  true   |   4    |        5
 *  End  |     5     |  false  |   —    |  loop terminated
 * ----------------------------------------------------------------------------
 *
 * মোট iteration: 5 বার (`0, 1, 2, 3, 4`)।
 *
 */

console.log('\n--- 2. Basic for Loop (0 to 4) ---');

for (let num = 0; num < 5; num++) {
    console.log(num);
}
// Output:
// 0
// 1
// 2
// 3
// 4


/**
 * ============================================================================
 * 3. SLIDE TRACE EXAMPLE ('Hello' 5 বার প্রিন্ট)
 * ============================================================================
 *
 * - স্লাইডে `var i = 0` ব্যবহার করা হয়েছিল; আধুনিক JS-এ block-scoped `let`
 *   ব্যবহার করা সাধারণত বেশি নিরাপদ।
 * - স্লাইডের mid-loop অবস্থায় (`i = 3`, `i < 5`) এর আগে 3টি `Hello` (`i = 0, 1, 2`)
 *   প্রিন্ট হয়ে গেছে এবং `console.log('Hello')` লাইনটি ৪র্থ বার চলার অপেক্ষায়।
 * - পুরো loop শেষ হলে মোট 5 বার `Hello` প্রিন্ট হয়।
 *
 */

console.log('\n--- 3. Slide Example (Hello 5 Times) ---');

for (let i = 0; i < 5; i++) {
    console.log('Hello');
}
// Output:
// Hello
// Hello
// Hello
// Hello
// Hello


/**
 * ============================================================================
 * 4. COMMON PITFALLS
 * ============================================================================
 *
 * Pitfall A: condition-এর পরে ভুল করে semicolon (`;`) দেওয়া
 * - `while (num < 5); { ... }` — তুলনার স্লাইডে এরকম একটি টাইপো `;` ছিল।
 * - `for` বা `while` header-এর ঠিক পরে `;` দিলে loop-এর body ফাঁকা ধরে নেয়;
 *   ফলে `while`-এ variable আপডেট না হওয়ায় infinite loop হতে পারে এবং
 *   `for`-এ পরের `{ ... }` ব্লকটি loop শেষে মাত্র একবার চলে।
 *
 *   // ভুল পদ্ধতি:
 *   // for (let k = 0; k < 5; k++); {
 *   //     console.log(k); // এখানে k এরর দিতে পারে বা loop-এর বাইরে শুধু একবার চলে
 *   // }
 *
 * Pitfall B: expression-গুলোর মাঝে comma (`,`) দেওয়া
 * - `for` header-এ তিনটি অংশ আলাদা করতে semicolon (`;`) লাগে, comma নয়।
 *
 * Pitfall C: `let` vs `var` scope পার্থক্য
 * - `for (let i = 0; i < 5; i++)` -> `i` শুধু loop ব্লকের ভেতরেই accessible।
 * - `for (var i = 0; i < 5; i++)` -> `i` loop-এর বাইরেও accessible থাকে (`5`)।
 *
 * Pitfall D: `for` header-এ `const` ব্যবহার
 * - `const i = 0; i < 5; i++` করলে `i++` reassign করতে গিয়ে TypeError দেয়।
 *
 */


/**
 * ============================================================================
 * 5. QUICK REFERENCE TABLE: while vs for
 * ============================================================================
 *
 * ----------------------------------------------------------------------------
 * বিষয়                  | while Loop                | for Loop
 * ----------------------------------------------------------------------------
 * Initialization         | loop-এর বাইরে             | header-এর 1st part
 * Condition              | while (condition)         | header-এর 2nd part
 * Update (++/--)         | loop body-এর ভেতরে        | header-এর 3rd part
 * সাধারণ ব্যবহার          | কতবার ঘুরবে অনিশ্চিত হলে  | নির্দিষ্ট count / range হলে
 * Infinite loop ঝুঁকি    | update ভুলে গেলে বেশি হয় | একই লাইনে থাকায় কম হয়
 * ----------------------------------------------------------------------------
 *
 * ============================================================================
 * 6. INTERVIEW NOTES
 * ============================================================================
 *
 * Q: In what order do the three expressions of a `for` loop execute?
 * A: Expression 1 (initialization) runs once at the start. Then before each
 *    iteration, expression 2 (condition) is checked. If true, the loop body
 *    runs, followed by expression 3 (update), and then expression 2 is
 *    checked again.
 *
 * Q: What is the difference between using `var` and `let` in a `for` loop?
 * A: `let` is block-scoped, so each iteration gets its own binding and the
 *    variable is not accessible outside the loop. `var` is function-scoped
 *    (or global-scoped outside a function) and leaks outside the loop body.
 *
 * Q: What happens if you put a semicolon right after `for (let i = 0; i < 5; i++);`?
 * A: JavaScript treats the semicolon as an empty loop body. The loop runs 5
 *    times doing nothing, and any `{ ... }` block after it executes only once
 *    outside the loop (throwing a ReferenceError if it references a `let i`).
 *
 * Q: Are all three expressions inside `for ( ; ; )` mandatory?
 * A: No, all three are optional, though the two semicolons are required. An
 *    omitted condition is treated as true, so `for (;;)` creates an infinite
 *    loop unless exited with `break`.
 *
 * ============================================================================
 * END OF FOR LOOP NOTES
 * ============================================================================
 */