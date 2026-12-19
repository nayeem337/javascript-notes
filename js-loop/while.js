/**
 * ============================================================================
 *             JAVASCRIPT LOOP: while LOOP (সহজ ও সম্পূর্ণ গাইড)
 * ============================================================================
 *
 * এক লাইনে মনে রাখো:
 * - যতক্ষণ কোনো শর্ত (Condition) সত্য (`true`) থাকে, ততক্ষণ একই কাজ বারবার
 *   চালানোর জন্য `while` Loop ব্যবহার করা হয়।
 *
 * Real-Life উদাহরণ (বিয়ে বাড়িতে ভাত পরিবেশন):
 * - বিয়ে বাড়িতে যতক্ষণ মেহমানের প্লেট খালি আছে বা মেহমান আরও চাইছে
 *   (`condition === true`), ততক্ষণ চামচ দিয়ে ভাত দেওয়া চলতেই থাকে।
 * - যখন মেহমান "আর লাগবে না" বলবে (`condition === false`), তখন পরিবেশন থামবে!
 *
 * সবচেয়ে গুরুত্বপূর্ণ পার্থক্য (`if` vs `while`):
 * - `if`    = শর্ত সত্য হলে কোডটি শুধু **একবার** চালাবে।
 * - `while` = শর্ত সত্য থাকা পর্যন্ত কোডটি **বারবার** চালাবে (যতক্ষণ না মিথ্যা হয়)।
 *
 * ============================================================================
 */


/**
 * ============================================================================
 * 1. IF VS WHILE RECAP — `if` শুধু একবার চলে
 * ============================================================================
 *
 * সহজ ভাষায়:
 * `number = 7` হওয়ায় `7 < 10` শর্তটি সত্য (`true`)।
 * কিন্তু এখানে `if` ব্যবহার করা হয়েছে বলে ভেতরের লেখাটি শুধু একবারই প্রিন্ট হবে,
 * তারপর পরের লাইনের কোড চলবে।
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
 * 2. STRUCTURE OF WHILE LOOP — কীভাবে লিখতে হয়?
 * ============================================================================
 *
 * Syntax:
 *   let loopVariable = startValue;     // 1. শুরু (Initialization)
 *
 *   while (condition) {                // 2. শর্ত চেক (Condition)
 *       // body of loop                // 3. আসল কাজ
 *       // update loopVariable         // 4. মান বাড়ানো/কমানো (Increment/Decrement)
 *   }
 *
 * যেভাবে কাজ করে (Step-by-Step):
 * 1. প্রথমে `while (condition)`-এর ভেতরের শর্তটি পরীক্ষা করা হয়।
 * 2. শর্ত `true` হলে `{ }` ব্লকের ভেতরের কোড (body) চলে।
 * 3. ব্লকের কাজ শেষ হলে আবার উপরে গিয়ে নতুন মান নিয়ে শর্ত চেক করে।
 * 4. যেই মুহূর্তে শর্ত `false` হবে, তখনই Loop বন্ধ (terminate) হয়ে যাবে!
 *
 * মনে রাখবে:
 * - Loop-এর ভেতরে একাধিক লাইন (statement) থাকলে `{ }` (Curly Braces) দেওয়া
 *   অবশ্যই জরুরি। (স্লাইডে "parenthesis" লেখা থাকলেও JS-এ একে Curly Braces বলে।)
 * - Loop Variable সবসময় `let` দিয়ে ঘোষণা করতে হয়, কারণ এর মান প্রতিবার বদলায়।
 *
 */


/**
 * ============================================================================
 * 3. WORKING WHILE LOOP — সংখ্যা বাড়িয়ে Loop থামানো
 * ============================================================================
 *
 * সহজ ভাষায়:
 * আমরা `'looooooooping'` লেখাটি ৫ বার (0, 1, 2, 3, 4) প্রিন্ট করতে চাই।
 * তাই `let num = 0;` দিয়ে শুরু করে প্রতিবার `num`-এর মান ১ করে বাড়াব।
 *
 * Step-by-Step Dry Run:
 * - Round 1: `num = 0` -> `0 < 5` (true)  -> print `looooooooping 0` -> `num` হলো `1`
 * - Round 2: `num = 1` -> `1 < 5` (true)  -> print `looooooooping 1` -> `num` হলো `2`
 * - Round 3: `num = 2` -> `2 < 5` (true)  -> print `looooooooping 2` -> `num` হলো `3`
 * - Round 4: `num = 3` -> `3 < 5` (true)  -> print `looooooooping 3` -> `num` হলো `4`
 * - Round 5: `num = 4` -> `4 < 5` (true)  -> print `looooooooping 4` -> `num` হলো `5`
 * - Check  : `num = 5` -> `5 < 5` (false) -> শর্ত মিথ্যা! Loop এখানেই শেষ!
 *
 */

// ----------- WHILE LOOP -----------
console.log('\n--- 2. Working while Loop ---');

let num = 0; // loop variable

while (num < 5) {
    console.log('looooooooping', num);

    // Loop Variable বাড়ানোর ৩টি উপায় (তিনটিই একই কাজ করে):
    // num = num + 1;   // উপায় ১: সাধারণ নিয়ম
    // num += 1;        // উপায় ২: শর্টহ্যান্ড (Shorthand)
    num++;              // উপায় ৩: সবচেয়ে প্রচলিত Increment Operator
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
 * 4. SLIDE TRACE EXAMPLE — 5 বার 'Hello' প্রিন্ট করা
 * ============================================================================
 *
 * সহজ ভাষায়:
 * স্লাইডে `var num = 0;` দেখানো হয়েছে, তবে আধুনিক JavaScript-এ আমরা `let`
 * ব্যবহার করি। `count` যখন বাড়তে বাড়তে `5` হবে, তখন `5 < 5` হয়ে যাবে `false`
 * এবং Loop বন্ধ হয়ে যাবে।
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
 * 5. INFINITE LOOP (অসীম লুপ) — সবচেয়ে বড় সতর্কতা!
 * ============================================================================
 *
 * সহজ ভাষায়:
 * যদি Loop-এর ভেতরে `num`-এর মান বাড়াতে (`num++`) ভুলে যাও, তাহলে `num`-এর
 * মান সবসময় `0`-ই থেকে যাবে। ফলে `0 < 5` শর্তটি আজীবন `true` থাকবে এবং
 * Loop আর কখনোই থামবে না — একেই **Infinite Loop** বলে!
 *
 * বিপদ:
 * - Infinite Loop চললে টার্মিনাল/ব্রাউজার হ্যাং বা স্লো হয়ে যেতে পারে।
 * - ভুল করে চালিয়ে ফেললে টার্মিনালে `Ctrl + C` চেপে থামাবে।
 *
 * (নিচের কোডটি ইচ্ছা করেই Comment করে রাখা হলো যাতে ফাইল রান করলে হ্যাং না হয়।)
 *
 * Note:
 * - স্লাইডের Infinite Loop ছবিতে Status বক্সে `num = 5` দেখানো হয়েছে (স্লাইডের
 *   ছোট টাইপো)। বাস্তবে `num` না বাড়ায় `num`-এর মান সবসময় `0` থাকে বলেই
 *   `num < 5` শর্তটি সত্য থাকে।
 *
 */

// উদাহরণ ১ (ভুল — num বাড়ানো হয়নি, তাই অনন্তকাল চলবে):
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
 * 6. REAL-WORLD EXAMPLE — বিয়ে বাড়িতে ভাত পরিবেশন (স্লাইডের উপমা)
 * ============================================================================
 *
 * সহজ ভাষায়:
 * ধরো সর্বোচ্চ ৩ চামচ ভাত পরিবেশন করা হবে। `platesServed` ১ থেকে শুরু হয়ে
 * ৩ পর্যন্ত চলবে, আর `4 <= 3` মিথ্যা হতেই পরিবেশন শেষ হবে।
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
 * 7. QUICK CHEAT SHEET — এক নজরে while Loop
 * ============================================================================
 *
 * ----------------------------------------------------------------------------
 * বিষয়                  | নিয়ম / উদাহরণ
 * ----------------------------------------------------------------------------
 * মূল কাজ                | শর্ত true থাকা পর্যন্ত কোড বারবার চালানো
 * Loop Variable keyword  | let (const দিলে মান পরিবর্তন করতে পারবে না)
 * Increment-এর ৩টি উপায় | num = num + 1;  /  num += 1;  /  num++;
 * Loop কখন থামে?         | যখন শর্ত (condition) false হয়
 * Infinite Loop-এর কারণ  | Loop variable আপডেট না করা (শর্ত সবসময় true)
 * Terminal-এ থামানোর উপায়| Ctrl + C
 * ----------------------------------------------------------------------------
 *
 * মনে রাখার সহজ Trick:
 * - "While" মানে **"যতক্ষণ"** — যতক্ষণ শর্ত সত্য, ততক্ষণ কাজ চলবে!
 * - `while` Loop লেখার সাথে সাথেই ভেতরে `num++` (বা update লাইন) আগে লিখে
 *   ফেলো, তাহলে Infinite Loop হওয়ার ভয় থাকবে না।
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