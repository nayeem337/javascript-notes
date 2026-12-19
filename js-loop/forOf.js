/**
 * ============================================================================
 *             JAVASCRIPT LOOP: for...of LOOP (সহজ ও সম্পূর্ণ গাইড)
 * ============================================================================
 *
 * এক লাইনে মনে রাখো:
 * - `for...of` Loop দিয়ে Array (বা String)-এর প্রতিটি Item একটি একটি করে
 *   বের করে তার ওপর একই কাজ বারবার চালানো যায়।
 *
 * কখন ব্যবহার করবে?
 * - যখন কোনো Array-এর সব Element সিরিয়াল করে দেখতে বা ব্যবহার করতে চাও।
 * - যখন আলাদা করে Index (`0, 1, 2...`) ম্যানেজ করার দরকার নেই।
 *
 * Syntax:
 *   for (const item of arrayName) {
 *       // প্রতিটি item-এর জন্য এই কোড একবার করে চলবে
 *   }
 *
 * মূল কাঠামো (Structure):
 *   for  (  const num     of      numbers  ) {
 *            ---------    --      -------
 *          (একটি Item)  (থেকে)  (পুরো Array)
 *       console.log(num);
 *   }
 *
 * ============================================================================
 */


/**
 * ============================================================================
 * 1. NUMBER ARRAY — প্রতিটি সংখ্যা একটি একটি করে প্রিন্ট করা
 * ============================================================================
 *
 * সহজ ভাষায়:
 * ধরো তোমার কাছে ৬টি সংখ্যা আছে।
 * - `console.log(numbers)` লিখলে পুরো Array একসাথে `[ 12, 98, ... ]` দেখাবে।
 * - কিন্তু `for...of` Loop লিখলে JavaScript নিজেই একটি একটি করে সংখ্যা নিয়ে
 *   `num` Variable-এ রাখবে এবং প্রতিবার `{ }`-এর ভেতরের কোড চালাবে।
 *
 * Step-by-Step Dry Run:
 * - Turn 1: `num = 12` -> প্রিন্ট করবে `12`
 * - Turn 2: `num = 98` -> প্রিন্ট করবে `98`
 * - Turn 3: `num = 45` -> প্রিন্ট করবে `45`
 * - Turn 4: `num = 63` -> প্রিন্ট করবে `63`
 * - Turn 5: `num = 21` -> প্রিন্ট করবে `21`
 * - Turn 6: `num = 72` -> প্রিন্ট করবে `72`
 * - আর কোনো Item বাকি নেই -> Loop নিজে থেকেই থেমে যাবে!
 *
 */

console.log('--- 1. for-of with Numbers ---');

const numbers = [12, 98, 45, 63, 21, 72];

console.log(numbers);
// Output: [ 12, 98, 45, 63, 21, 72 ]

for (const num of numbers) {
    console.log(num);
}
// Output:
// 12
// 98
// 45
// 63
// 21
// 72


/**
 * ============================================================================
 * 2. STRING ARRAY — প্রতিটি ফলের সাথে একাধিক লাইনের কাজ করা
 * ============================================================================
 *
 * সহজ ভাষায়:
 * Loop-এর `{ }` (Curly Brace)-এর ভেতরে যত লাইন কোড থাকবে, প্রতিটি Item-এর
 * জন্য সব লাইন একসাথে চলবে।
 *
 * মনে রাখবে:
 * - Variable-এর নাম (যেমন: `fruit`, `num`) তুমি নিজের মতো অর্থবহ দিতে পারো।
 * - সাধারণত Array-এর নাম বহুবচন (`fruits`) এবং ভেতরের Item একবচন (`fruit`)
 *   রাখলে কোড পড়তে সুবিধা হয়।
 *
 */

console.log('\n--- 2. for-of with Fruits ---');

const fruits = ['orange', 'apple', 'banana', 'jackfruit', 'watermelon'];

for (const fruit of fruits) {
    console.log(fruit);
    console.log('I want to eat');
}
// Output:
// orange
// I want to eat
// apple
// I want to eat
// banana
// I want to eat
// jackfruit
// I want to eat
// watermelon
// I want to eat


/**
 * ============================================================================
 * 3. REAL-WORLD EXAMPLE — Shopping Cart-এর মোট বিল হিসাব করা
 * ============================================================================
 *
 * সহজ ভাষায়:
 * ধরো E-Commerce Cart-এ ৩টি পণ্যের দাম আছে।
 * প্রতিটি পণ্যের দাম এক এক করে `total`-এর সাথে যোগ করলেই মোট বিল বের হবে।
 * (এখানে `total`-এর মান প্রতিবার বদলাবে বলে `let` ব্যবহার করা হয়েছে।)
 *
 */

console.log('\n--- 3. Real-World Example: Total Bill ---');

const cartPrices = [250, 400, 150];
let total = 0;

for (const price of cartPrices) {
    total = total + price;
}

console.log('Total Bill:', total);
// Output: Total Bill: 800


/**
 * ============================================================================
 * 4. BONUS — STRING-এর ওপরেও for...of কাজ করে!
 * ============================================================================
 *
 * সহজ ভাষায়:
 * String-ও Iterable (একটার পর একটা অক্ষর সাজানো থাকে), তাই `for...of` দিয়ে
 * একটি শব্দের প্রতিটি অক্ষর আলাদাভাবে বের করা যায়।
 *
 */

console.log('\n--- 4. Bonus: for-of with String ---');

const word = 'HERO';

for (const letter of word) {
    console.log(letter);
}
// Output:
// H
// E
// R
// O


/**
 * ============================================================================
 * 5. QUICK CHEAT SHEET — এক নজরে for...of
 * ============================================================================
 *
 * ----------------------------------------------------------------------------
 * বিষয়                  | নিয়ম / উদাহরণ
 * ----------------------------------------------------------------------------
 * মূল কাজ                | প্রতিটি Element সরাসরি বের করে কাজ করা
 * Array-তে কাজ করে?      | YES  -> for (const item of arr) { ... }
 * String-এ কাজ করে?      | YES  -> for (const ch of str) { ... }
 * Plain Object-এ কাজ করে?| NO   -> TypeError (Object directly iterable নয়)
 * Original Array বদলায়? | NO   -> নিজে থেকে Array পরিবর্তন করে না
 * Loop কখন থামে?         | শেষ Item শেষ হলে নিজেই থেমে যায়
 * ----------------------------------------------------------------------------
 *
 * মনে রাখার সহজ Trick:
 * - "Array-এর **OF** (থেকে) একটা করে Item আনো" = `for (const item of array)`
 * - ভেতরে `const` দিলেও এরর দেয় না, কারণ প্রতি রাউন্ডে (iteration) JavaScript
 *   নতুন একটি ব্লক-স্কোপড Variable তৈরি করে (পুরোনোটাকে reassign করে না)।
 *
 * ============================================================================
 * 6. INTERVIEW NOTES
 * ============================================================================
 *
 * Q: Why does `const` work inside a `for...of` loop without throwing an error?
 * A: JavaScript creates a new block-scoped binding for each loop iteration, so
 *    the variable is not reassigned within the same iteration.
 *
 * Q: What data types work with `for...of`?
 * A: Iterable values such as Arrays, Strings, Maps, and Sets. Plain objects
 *    (`{}`) are not directly iterable and throw a TypeError with `for...of`.
 *
 * Q: What happens if you try to modify the loop variable when iterating over
 *    primitives (numbers/strings)?
 * A: Use `let` if you need to reassign the loop variable inside the block,
 *    though changing that variable does not modify the original array.
 *
 * Q: When should you prefer a classic `for` loop instead of `for...of`?
 * A: When you need the index directly, want to loop backwards, or need to skip
 *    elements using a custom step size.
 *
 * ============================================================================
 * END OF FOR-OF LOOP NOTES
 * ============================================================================
 */