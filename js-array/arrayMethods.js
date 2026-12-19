/**
 * ============================================================================
 *        JAVASCRIPT ARRAY METHODS: join(), concat(), slice(), splice()
 * ============================================================================
 *
 * চারটি Method এক লাইনে মনে রাখো:
 *
 * 1. join()   = Array-এর সব Item জুড়ে একটি STRING তৈরি করে।
 * 2. concat() = দুই বা তার বেশি Array জুড়ে একটি NEW ARRAY তৈরি করে।
 * 3. slice()  = Array থেকে নির্দিষ্ট Item COPY করে নতুন Array তৈরি করে।
 * 4. splice() = Original Array থেকে Item DELETE, ADD অথবা REPLACE করে।
 *
 * সবচেয়ে গুরুত্বপূর্ণ পার্থক্য:
 * - join(), concat(), slice() = Original Array পরিবর্তন করে না।
 * - splice()                  = Original Array পরিবর্তন করে।
 *
 * ============================================================================
 */


/**
 * ============================================================================
 * 1. join() — ARRAY থেকে STRING তৈরি করা
 * ============================================================================
 *
 * সহজ ভাষায়:
 * ধরো তোমার কাছে কয়েকটি Fruit-এর নাম আছে।
 * তুমি সব নাম একসাথে একটি Sentence বা Text হিসেবে দেখতে চাও।
 * তখন join() ব্যবহার করবে।
 *
 * Syntax:
 * array.join(separator)
 *
 * মনে রাখবে:
 * - Array-এর সব Item একসাথে জুড়ে একটি STRING তৈরি করে।
 * - Original Array পরিবর্তন হয় না।
 * - separator দিয়ে Item-এর মাঝখানে কী বসবে তা নির্ধারণ করা যায়।
 * - separator না দিলে Default হিসেবে Comma (,) বসে।
 *
 */

const fruits = ['Apple', 'Mango', 'Banana', 'Orange'];

console.log('--- 1. join() ---');

// Default: Item-এর মাঝে শুধু Comma বসবে।
console.log(fruits.join());
// Output: Apple,Mango,Banana,Orange

// Comma-এর পরে একটি Space বসবে।
console.log(fruits.join(', '));
// Output: Apple, Mango, Banana, Orange

// Item-এর মাঝে Dash বসবে।
console.log(fruits.join(' - '));
// Output: Apple - Mango - Banana - Orange

// Item-এর মাঝে Pipe বসবে।
console.log(fruits.join(' | '));
// Output: Apple | Mango | Banana | Orange

// কোনো Separator থাকবে না।
console.log(fruits.join(''));
// Output: AppleMangoBananaOrange

// Original Array পরিবর্তন হয়নি।
console.log(fruits);
// Output: [ 'Apple', 'Mango', 'Banana', 'Orange' ]


/**
 * ============================================================================
 * 2. concat() — দুই বা তার বেশি ARRAY একসাথে জোড়া লাগানো
 * ============================================================================
 *
 * সহজ ভাষায়:
 * ধরো তোমার কাছে দুইটি আলাদা Array আছে।
 * তুমি দুইটি Array-এর সব Item একসাথে একটি নতুন Array-তে রাখতে চাও।
 * তখন concat() ব্যবহার করবে।
 *
 * Syntax:
 * array1.concat(array2, array3, ...)
 *
 * মনে রাখবে:
 * - দুই বা তার বেশি Array একসাথে জোড়া লাগায়।
 * - একটি নতুন Array Return করে।
 * - Original Array পরিবর্তন হয় না।
 * - যত ইচ্ছা Array একসাথে জোড়া দিতে পারো।
 *
 */

const boys = ['Rahim', 'Karim'];
const girls = ['Nila', 'Mim'];
const others = ['Sakib', 'Rakib'];

console.log('\n--- 2. concat() ---');

// Boys এবং Girls Array একসাথে জোড়া লাগানো।
const students = boys.concat(girls);

console.log(students);
// Output: [ 'Rahim', 'Karim', 'Nila', 'Mim' ]

// একাধিক Array একসাথে জোড়া লাগানো।
const allStudents = boys.concat(girls, others);

console.log(allStudents);
// Output: [ 'Rahim', 'Karim', 'Nila', 'Mim', 'Sakib', 'Rakib' ]

// Original Array পরিবর্তন হয়নি।
console.log(boys);
// Output: [ 'Rahim', 'Karim' ]

console.log(girls);
// Output: [ 'Nila', 'Mim' ]


/**
 * ============================================================================
 * 3. slice() — ARRAY থেকে নির্দিষ্ট ITEM COPY করা
 * ============================================================================
 *
 * সহজ ভাষায়:
 * ধরো তোমার কাছে ৫টি Product আছে।
 * তুমি শুধু মাঝখানের কয়েকটি Product আলাদা একটি Array-তে নিতে চাও।
 * তখন slice() ব্যবহার করবে।
 *
 * Syntax:
 * array.slice(startIndex, endIndex)
 *
 * সবচেয়ে গুরুত্বপূর্ণ নিয়ম:
 * - START = Inclusive (Start Index-এর Item নেওয়া হবে)
 * - END   = Exclusive (End Index-এর Item নেওয়া হবে না)
 *
 * উদাহরণ:
 * slice(1, 4)
 * - Index 1 থেকে শুরু হবে।
 * - Index 4-এর আগ পর্যন্ত Item নেওয়া হবে।
 * - অর্থাৎ Index 1, 2, 3 নেওয়া হবে।
 *
 * মনে রাখবে:
 * - নতুন Array Return করে।
 * - Original Array পরিবর্তন হয় না।
 * - শুধু নির্দিষ্ট Item Copy করে।
 * - শুধু Start দিলে Start থেকে শেষ পর্যন্ত Copy করে।
 *
 */

const products = ['Laptop', 'Mobile', 'Keyboard', 'Mouse', 'Monitor'];

console.log('\n--- 3. slice() ---');

// Index 1 থেকে Index 3 পর্যন্ত Item Copy হবে।
// Index 4 নেওয়া হবে না।
const selectedProducts = products.slice(1, 4);

console.log(selectedProducts);
// Output: [ 'Mobile', 'Keyboard', 'Mouse' ]

// Index 0 থেকে Index 1 পর্যন্ত Copy হবে।
console.log(products.slice(0, 2));
// Output: [ 'Laptop', 'Mobile' ]

// Index 2 থেকে শেষ পর্যন্ত সব Item Copy হবে।
console.log(products.slice(2));
// Output: [ 'Keyboard', 'Mouse', 'Monitor' ]

// শেষের দুইটি Item Copy হবে।
console.log(products.slice(-2));
// Output: [ 'Mouse', 'Monitor' ]

// Original Array পরিবর্তন হয়নি।
console.log(products);
// Output: [ 'Laptop', 'Mobile', 'Keyboard', 'Mouse', 'Monitor' ]


/**
 * ============================================================================
 * 4. splice() — ORIGINAL ARRAY থেকে ITEM DELETE / ADD / REPLACE করা
 * ============================================================================
 *
 * সহজ ভাষায়:
 * ধরো তোমার কাছে একটি Array আছে।
 * তুমি সেই Array থেকে কোনো Item Delete করতে চাও,
 * নতুন Item Add করতে চাও অথবা পুরোনো Item Replace করতে চাও।
 * তখন splice() ব্যবহার করবে।
 *
 * Syntax:
 * array.splice(startIndex, deleteCount, item1, item2, ...)
 *
 * Parameter-এর কাজ:
 * - startIndex  = কোন Index থেকে কাজ শুরু হবে?
 * - deleteCount = কয়টি Item Delete হবে?
 * - item        = নতুন কোন Item Add হবে?
 *
 * মনে রাখবে:
 * - Original Array সরাসরি পরিবর্তন করে।
 * - Delete হওয়া Item-গুলো একটি নতুন Array হিসেবে Return করে।
 * - Delete, Add এবং Replace — তিনটি কাজই করতে পারে।
 * - deleteCount না দিলে Start Index থেকে শেষ পর্যন্ত সব Item Delete হয়।
 *
 */


// ----------------------------------------------------------------------------
// A. DELETE — Original Array থেকে Item মুছে ফেলা
// ----------------------------------------------------------------------------

console.log('\n--- 4A. splice() - DELETE ---');

const colors = ['Red', 'Green', 'Blue', 'Yellow'];

// Index 1 থেকে শুরু করে 2টি Item Delete হবে।
const removedColors = colors.splice(1, 2);

console.log(removedColors);
// Output: [ 'Green', 'Blue' ]

// Original Array থেকে Green এবং Blue চলে গেছে।
console.log(colors);
// Output: [ 'Red', 'Yellow' ]


// ----------------------------------------------------------------------------
// B. ADD — Original Array-তে নতুন Item যোগ করা
// ----------------------------------------------------------------------------

console.log('\n--- 4B. splice() - ADD ---');

const names = ['Rahim', 'Karim', 'Sakib'];

// Index 1-এ 0টি Item Delete করে Nila Add হবে।
names.splice(1, 0, 'Nila');

console.log(names);
// Output: [ 'Rahim', 'Nila', 'Karim', 'Sakib' ]


// ----------------------------------------------------------------------------
// C. REPLACE — পুরোনো Item বাদ দিয়ে নতুন Item বসানো
// ----------------------------------------------------------------------------

console.log('\n--- 4C. splice() - REPLACE ---');

const languages = ['PHP', 'Java', 'Python'];

// Index 1 থেকে 1টি Item Delete করে JavaScript বসানো হবে।
languages.splice(1, 1, 'JavaScript');

console.log(languages);
// Output: [ 'PHP', 'JavaScript', 'Python' ]


// ----------------------------------------------------------------------------
// D. DELETE COUNT না দিলে কী হয়?
// ----------------------------------------------------------------------------

console.log('\n--- 4D. splice() - DELETE REST ---');

const letters = ['A', 'B', 'C', 'D', 'E'];

// Index 2 থেকে শেষ পর্যন্ত সব Item Delete হবে।
const removedLetters = letters.splice(2);

console.log(removedLetters);
// Output: [ 'C', 'D', 'E' ]

console.log(letters);
// Output: [ 'A', 'B' ]


/**
 * ============================================================================
 * 5. SLICE() VS SPLICE() — সবচেয়ে গুরুত্বপূর্ণ পার্থক্য
 * ============================================================================
 *
 * slice():
 * - নির্দিষ্ট Item Copy করে।
 * - নতুন Array Return করে।
 * - Original Array পরিবর্তন করে না।
 *
 * splice():
 * - Original Array থেকে Item Delete / Add / Replace করে।
 * - Original Array পরিবর্তন করে।
 * - Delete হওয়া Item-গুলো Return করে।
 *
 * সহজ উদাহরণ:
 * - slice()  = আসল কাগজের Photocopy করা।
 * - splice() = আসল কাগজ কাঁচি দিয়ে কেটে ফেলা।
 *
 */

console.log('\n--- 5. slice() vs splice() ---');

const numbers1 = [10, 20, 30, 40];

// slice() দিয়ে Copy করা।
const sliceResult = numbers1.slice(1, 3);

console.log(sliceResult);
// Output: [ 20, 30 ]

console.log(numbers1);
// Output: [ 10, 20, 30, 40 ] (Original ঠিক আছে!)


// splice() দিয়ে Delete করা।
const numbers2 = [10, 20, 30, 40];

const spliceResult = numbers2.splice(1, 2);

console.log(spliceResult);
// Output: [ 20, 30 ] (যেগুলো Delete হয়েছে)

console.log(numbers2);
// Output: [ 10, 40 ] (Original পরিবর্তন হয়েছে!)


/**
 * ============================================================================
 * 6. QUICK CHEAT SHEET — এক নজরে চারটি METHOD
 * ============================================================================
 *
 * ----------------------------------------------------------------------------
 * Method    | কাজ                    | Original Change? | Return Value
 * ----------------------------------------------------------------------------
 * join()    | Array থেকে String      | NO               | String
 * concat()  | Array জোড়া লাগানো      | NO               | New Array
 * slice()   | Array থেকে Item Copy   | NO               | New Array
 * splice()  | Delete / Add / Replace | YES              | Removed Array
 * ----------------------------------------------------------------------------
 *
 * মনে রাখার সহজ Trick:
 * - join()   = Text বানাও।
 * - concat() = Array জোড়া লাগাও।
 * - slice()  = Copy করো।
 * - splice() = কাটাছেঁড়া করো।
 *
 * ============================================================================
 * 7. INTERVIEW NOTES
 * ============================================================================
 *
 * Q: Which Array methods modify the original array?
 * A: Among these four, splice() modifies the original array.
 *    (Also push(), pop(), shift(), unshift() modify the original array.)
 *
 * Q: Does slice() modify the original array?
 * A: No, slice() returns a shallow copy.
 *
 * Q: What is the difference between slice() and splice()?
 * A: slice() copies a portion of an array without modifying the original.
 *    splice() modifies the original array by deleting, adding or replacing
 *    elements.
 *
 * Q: What does join() return?
 * A: A String.
 *
 * Q: What does concat() return?
 * A: A new Array.
 *
 * ============================================================================
 * END OF ARRAY METHODS NOTES
 * ============================================================================
 */