/**
 * ============================================================================
 *                        JAVASCRIPT LOOP: while LOOP
 * ============================================================================
 *
 * মূল ধারণা:
 * - শর্ত (Condition) true থাকা পর্যন্ত নির্দিষ্ট কোড ব্লক বারবার execute হয়।
 * - শর্ত false হলেই loop বন্ধ (terminate) হয়।
 *
 * বাস্তব উদাহরণ (বিয়ে বাড়িতে ভাত পরিবেশন):
 * - মেহমানের আরও প্রয়োজন থাকা পর্যন্ত (condition === true) পরিবেশন চলে।
 * - আর প্রয়োজন না থাকলে (condition === false) পরিবেশন থেমে যায়।
 *
 * if vs while:
 * - if    = শর্ত true হলে কোড ব্লক সর্বোচ্চ একবার চলে।
 * - while = শর্ত true থাকা পর্যন্ত কোড ব্লক বারবার চলে।
 *
 * ============================================================================
 */


/**
 * ============================================================================
 * 1. if vs while — if একবার চলে
 * ============================================================================
 *
 * - number = 7 হওয়ায় (7 < 10) শর্তটি true।
 * - if হওয়ায় ভেতরের লাইনটি একবারই প্রিন্ট হয়, এরপর পরের স্টেটমেন্ট চলে।
 *
 */

console.log('--- 1. if Condition (Runs Once) ---');

const number = 7;

if (number < 10) {
    console.log('choto ekta number paisi');
}
console.log('something new is cooking');
// Output:
// choto ekta number paisi
// something new is cooking


/**
 * ============================================================================
 * 2. STRUCTURE OF WHILE LOOP
 * ============================================================================
 *
 * Syntax:
 *   let loopVariable = startValue;     // 1. Initialization
 *
 *   while (condition) {                // 2. Condition check
 *       // body of loop                // 3. Code block
 *       // update loopVariable         // 4. Increment / Decrement
 *   }
 *
 * Execution Flow:
 * 1. while (condition)-এর শর্ত পরীক্ষা হয়।
 * 2. শর্ত true হলে { } ব্লকের ভেতরের কোড execute হয়।
 * 3. ব্লক শেষ হলে আপডেট হওয়া মান নিয়ে আবার শর্ত পরীক্ষা হয়।
 * 4. শর্ত false হলে loop terminate হয়।
 *
 * Key Notes:
 * - একাধিক statement থাকলে { } (Curly Braces) দিতে হয়।
 *   (স্লাইডে "parenthesis" লেখা থাকলেও JavaScript-এ এগুলো Curly Braces।)
 * - Counter variable-এর মান বদলায় বলে let ব্যবহার করা হয়; const reassign করা
 *   যায় না।
 *
 */


/**
 * ============================================================================
 * 3. WORKING WHILE LOOP (Increment সহ)
 * ============================================================================
 *
 * লক্ষ্য: 'looooooooping' লেখাটি 5 বার (0 থেকে 4) প্রিন্ট করা।
 *
 * Dry Run:
 * - Round 1: num = 0 -> 0 < 5 (true)  -> print 'looooooooping 0' -> num = 1
 * - Round 2: num = 1 -> 1 < 5 (true)  -> print 'looooooooping 1' -> num = 2
 * - Round 3: num = 2 -> 2 < 5 (true)  -> print 'looooooooping 2' -> num = 3
 * - Round 4: num = 3 -> 3 < 5 (true)  -> print 'looooooooping 3' -> num = 4
 * - Round 5: num = 4 -> 4 < 5 (true)  -> print 'looooooooping 4' -> num = 5
 * - Check  : num = 5 -> 5 < 5 (false) -> loop terminated
 *
 */

// ----------- WHILE LOOP -----------
console.log('\n--- 2. Working while Loop ---');

let num = 0; // loop variable

while (num < 5) {
    console.log('looooooooping', num);

    // Increment-এর ৩টি পদ্ধতি (তিনটিই একই কাজ করে):
    // num = num + 1;   // সাধারণ ফর্ম
    // num += 1;        // Shorthand assignment
    num++;              // Increment operator
}
// Output:
// looooooooping 0
// looooooooping 1
// looooooooping 2
// looooooooping 3
// looooooooping 4

console.log('Loop শেষে num-এর মান:', num);
// Output: Loop শেষে num-এর মান: 5


/**
 * ============================================================================
 * 4. SLIDE TRACE EXAMPLE (5 বার 'Hello' প্রিন্ট)
 * ============================================================================
 *
 * - স্লাইডে var num = 0; ব্যবহার করা হয়েছিল; আধুনিক JS-এ let ব্যবহৃত হয়।
 * - count-এর মান 5 হলে (5 < 5) false হয় এবং loop বন্ধ হয়।
 *
 */

console.log('\n--- 3. Slide Example (Hello 5 Times) ---');

let count = 0;

while (count < 5) {
    console.log('Hello');
    count = count + 1;
}
// Output:
// Hello
// Hello
// Hello
// Hello
// Hello


/**
 * ============================================================================
 * 5. INFINITE LOOP (অসীম লুপ)
 * ============================================================================
 *
 * কারণ:
 * - Loop-এর ভেতরে num আপডেট (যেমন: num++) না করলে মান পরিবর্তন হয় না।
 * - ফলে condition সবসময় true থেকে যায় এবং loop থামে না।
 *
 * প্রভাব ও সমাধান:
 * - Terminal বা Browser hang/slow হতে পারে।
 * - Terminal-এ চলমান infinite loop থামাতে: Ctrl + C
 *
 * (ফাইল রান করার সময় hang এড়াতে নিচের উদাহরণগুলো comment করে রাখা হয়েছে।)
 *
 * Note:
 * - স্লাইডের Infinite Loop ছবিতে Status-এ num = 5 দেখানো হয়েছে (টাইপো)।
 *   বাস্তবে increment না থাকায় num = 0 থেকেই যায়, তাই num < 5 true থাকে।
 *
 */

// উদাহরণ ১ (ভুল — num বাড়ানো হয়নি):
// const badNum = 0;
// while (badNum < 5) {
//     console.log('looooooooping');
// }

// উদাহরণ ২ (ভুল — 'Hello' অনন্তকাল প্রিন্ট হতে থাকবে):
// let badCount = 0;
// while (badCount < 5) {
//     console.log('Hello');
// }


/**
 * ============================================================================
 * 6. REAL-WORLD EXAMPLE: বিয়ে বাড়িতে ভাত পরিবেশন
 * ============================================================================
 *
 * - scoop 1 থেকে শুরু হয়ে 3 পর্যন্ত চলে (মোট 3 চামচ)।
 * - scoop-এর মান 4 হলে (4 <= 3) false হয় এবং পরিবেশন শেষ হয়।
 *
 */

console.log('\n--- 4. Real-World Example: Serving Rice ---');

let scoop = 1;

while (scoop <= 3) {
    console.log('ভাত পরিবেশন করা হলো — চামচ নং:', scoop);
    scoop++;
}
console.log('পরিবেশন শেষ!');
// Output:
// ভাত পরিবেশন করা হলো — চামচ নং: 1
// ভাত পরিবেশন করা হলো — চামচ নং: 2
// ভাত পরিবেশন করা হলো — চামচ নং: 3
// পরিবেশন শেষ!


/**
 * ============================================================================
 * 7. QUICK REFERENCE TABLE
 * ============================================================================
 *
 * ----------------------------------------------------------------------------
 * বিষয়                   | বিবরণ / উদাহরণ
 * ----------------------------------------------------------------------------
 * কাজ                     | শর্ত true থাকা পর্যন্ত কোড ব্লক পুনরাবৃত্তি করা
 * Counter keyword         | let (const reassign করা যায় না)
 * Increment-এর ৩টি ফর্ম    | num = num + 1;  /  num += 1;  /  num++;
 * থামার শর্ত               | condition false হলে
 * Infinite loop-এর কারণ   | loop variable আপডেট না করা (শর্ত সবসময় true)
 * Terminal-এ বন্ধ করা      | Ctrl + C
 * ----------------------------------------------------------------------------
 *
 * Key Takeaways:
 * - while loop: শর্ত সত্য থাকা পর্যন্ত কোড চলতে থাকে।
 * - Infinite loop এড়াতে condition-এ ব্যবহৃত variable-এর update স্টেটমেন্ট
 *   loop body-তে থাকা আবশ্যক।
 *
 * ============================================================================
 * 8. INTERVIEW NOTES
 * ============================================================================
 *
 * Q: What is the main difference between an `if` statement and a `while` loop?
 * A: An `if` statement executes its code block at most once if the condition
 *    is true. A `while` loop repeats its code block as long as the condition
 *    remains true.
 *
 * Q: What causes an infinite loop in a `while` loop?
 * A: When the loop condition never evaluates to false—most commonly because
 *    the loop variable is not updated inside the loop body.
 *
 * Q: Why can't `const` be used for a counter variable that increments?
 * A: Because incrementing reassigns the variable, which throws a TypeError for
 *    `const`. Use `let` instead.
 *
 * Q: What happens if the condition in a `while` loop is false from the start?
 * A: The loop body does not execute even once.
 *
 * ============================================================================
 * END OF WHILE LOOP NOTES
 * ============================================================================
 */