/**
 * ============================================================================
 *                 MATH NEEDED FOR PROGRAMMING (JS Foundation Notes)
 * ============================================================================
 * Note: Ei file-e kono executable code nei, shob comment kora note.
 * Tumi direct copy kore tomar 'math.js' file-e rekhe dite paro.
 * ============================================================================
 */


/**
 * 1. NUMBER: Positive (+ve), Negative (-ve), Zero (0)
 * ----------------------------------------------------------------------------
 * Concept: Programming-e shob dhoroner shongkha-i hocche 'Number'.
 * 
 * Real-World Example:
 *  - Positive (+50) : Tomar bKash wallet-e 50 taka balance ache, ba Daraz-e 
 *                     ekta product-er 50 ta stock baki ache.
 *  - Negative (-9)  : Bank account-e 9 taka loan/overdraft ache, ba temperature 
 *                     -9°C, ba game-e player-er score kome -9 hoye geche.
 *  - Zero (0)       : Shopping cart ekhono khali (0 items), ba mobile data shesh (0 MB).
 */


/**
 * 2. INTEGER (Purno Shongkha) -> Odd (Bijor) & Even (Jor)
 * ----------------------------------------------------------------------------
 * Concept: Dosomik chara jekono purno shongkha (2, 88, 897).
 * 
 * Real-World Example:
 *  - Integer kothay lage? Manusher shongkha (5 users), Shirt quantity (2 ta), 
 *    Page number (Page 88). Karon 2.5 ta manush ba 1.5 ta shirt order kora jay na!
 *  - Even / Jor (2, 4, 88)    : Website-er table-e prottek 2 no. row-er background 
 *                               color alada kora (Zebra striping).
 *  - Odd / Bijor (1, 3, 897)  : Lottery-te bijor serial winner ber kora, ba 
 *                               jor-bijor date onujayi gari parking rule.
 */


/**
 * 3. FLOAT / FLOATING-POINT NUMBER (Dosomik Shongkha)
 * ----------------------------------------------------------------------------
 * Concept: Dosomik-wala shongkha (5.6, 2.2).
 * JS Tip : C/Java-te Integer ar Float alada holeo, JavaScript-e duita-i 
 *          ek e 'Number' type! Tai tension kom.
 * 
 * Real-World Example:
 *  - Product price (99.50 taka), Uber ride distance (5.6 km), User rating 
 *    (4.8 star), CGPA (3.75), ba Google Map-er GPS location (23.8103).
 */


/**
 * 4. BASIC OPERATIONS: +, -, *, /
 * ----------------------------------------------------------------------------
 * Concept: Programming-e guner jonno (*) ar vager jonno (/) use hoy.
 * 
 * Real-World Example (E-Commerce Checkout):
 *  - Addition (+)       : 500 takar shirt + 60 takar delivery charge = 560 taka.
 *  - Subtraction (-)    : Total bill 560 - 100 taka Eid promo discount = 460 taka.
 *  - Multiplication (*) : 1 ta burger 250 taka * 3 ta burger = 750 taka.
 *  - Division (/)       : Restaurant bill 1200 taka / 4 jon bondhu = 300 taka each.
 */


/**
 * 5. MORE OPERATIONS: % (Modulus / Remainder) & Brackets ( ), [ ]
 * ----------------------------------------------------------------------------
 * Concept:
 *  - (%) Modulus : Eta percentage NA! Programming-e (%) mane VAGSHESH (Remainder).
 *                  Jemon: 10 % 3 = 1 (10 ke 3 diye vag korle 1 baki thake).
 *  - ( ) First Bracket  : Math-er BODMAS rule-er moto ( ) er kaj shobar age hoy.
 *  - [ ] Third Bracket  : JS-e ekadhik data-r list (Array) banate [ ] use hoy.
 * 
 * Real-World Example of (%) Remainder:
 *  - Odd/Even Check  : Kono number ke 2 diye (%) korle jodi 0 ashe (8 % 2 = 0), 
 *                      tahole sheta Even (Jor). Ar 1 ashle (7 % 2 = 1), Odd (Bijor)!
 *  - Time Convert    : 130 minute ke ghontay nile: 130 % 60 = 10 minute baki thake
 *                      (mane 2 ghonta 10 minute).
 */


/**
 * 6. PERCENTAGE (% Calculation in Code)
 * ----------------------------------------------------------------------------
 * Concept: JS-e direct '5%' likha jay na. Formula: (total * rate) / 100
 * 
 * Real-World Example:
 *  - Question : 50 taka er 10% koto?
 *    Formula  : (50 * 10) / 100  --> Answer: 5 taka.
 *  - Discount : 2000 takar panjabi-te 15% discount = (2000 * 15) / 100 = 300 taka off!
 *  - VAT/Tax  : 1000 takar food bill-e 5% VAT = (1000 * 5) / 100 = 50 taka VAT.
 */


/**
 * 7. SUM (Jogfol / Grand Total): 14, 18, 16
 * ----------------------------------------------------------------------------
 * Concept: Ekadhik value eksathe jog kora -> 14 + 18 + 16 = 48.
 * 
 * Real-World Example:
 *  - Daraz / Foodpanda Cart : Cart-e add kora shob item-er price jog kore 
 *                             total bill dekhano.
 *  - Expense Tracker App    : Masher basha vara + bazar + current bill-er Sum.
 */


/**
 * 8. AVERAGE (Gor): 14, 18, 16
 * ----------------------------------------------------------------------------
 * Concept: Shob shongkhar Sum ke total koyta shongkha ache ta diye vag kora.
 *          Formula: (14 + 18 + 16) / 3  -->  48 / 3 = 16.
 * 
 * Real-World Example:
 *  - Product Review Rating : 3 jon buyer rating dilo 5, 4, 3 star.
 *                            Average rating = (5 + 4 + 3) / 3 = 4.0 star.
 *  - Cricket Run Rate      : 10 over-e 80 run hole average = 80 / 10 = 8.0 run/over.
 */


/**
 * 9. MAX / MIN (Highest & Lowest Value): 14, 18, 16
 * ----------------------------------------------------------------------------
 * Concept: Ekta list theke shobcheye boro (Max = 18) ar choto (Min = 14) ber kora.
 * 
 * Real-World Example:
 *  - Price Filter    : E-commerce site-e "Lowest Price" (Min) ba "Highest Price" 
 *                      (Max) product khuje ber kora.
 *  - Auction / Exam  : Auction-e ke shobcheye beshi dam (Max bid) daklo, ba race-e 
 *                      ke shobcheye kom shomoye (Min time) jitlo.
 */


/**
 * 10. SERIES (Dhara / Sequence)
 * ----------------------------------------------------------------------------
 * Concept: Ekta nirdishto pattern mene chola shongkhar dhara.
 *          - Normal Series : 1, 2, 3, 4, 5 ...
 *          - Even Series   : 2, 4, 6, 8, 10 ...
 *          - Namta Series  : 5, 10, 15, 20 ...
 * 
 * Real-World Example:
 *  - Website Pagination : Google search ba Facebook-er niche Page 1, 2, 3, 4, 5.
 *  - Bank EMI / Kisti   : 12 masher kistir serial (Month 1 to Month 12).
 *  - JS Loop            : Ek e kaj 100 bar korar jonno 1 theke 100 series lagbe.
 */


/**
 * 11. AREA: TRIANGLE (Khetrofol Nirnoy)
 * ----------------------------------------------------------------------------
 * Concept: Geometry-r formula ke code-e convert kora.
 *          - Triangle (Tribhuj)     : 0.5 * base * height  (Half * Vumi * Ucchota)
 *          - Rectangle (Ayotokhetro): length * width       (Doirgho * Prostho)
 * 
 * Real-World Example:
 *  - Property / Land App : Ekta tribhujakar jomir vumi 20ft ar ucchota 15ft hole
 *                          Area = 0.5 * 20 * 15 = 150 sq. ft.
 *  - UI / Game Design    : Screen-er ekta card ba game character-er box size 
 *                          (width * height) calculate kora.
 */


/**
 * 12. BONUS FOR JS: ROUNDING NUMBERS (Dosomik Thik Kora)
 * ----------------------------------------------------------------------------
 * Concept: Vag korle onek shomoy 33.3333333 erokom lomba dosomik ashe. 
 *          JS-e etake 3 vabe purno shongkha kora jay:
 *          - Round : 4.6 -> 5,  4.2 -> 4  (Normal math-er niyom)
 *          - Ceil  : 4.1 -> 5             (Ceiling = Chhad, jor kore upore uthbe)
 *          - Floor : 4.9 -> 4             (Floor = Mejhe, jor kore niche nambe)
 * 
 * Real-World Example:
 *  - Ceil  : 1 ta bus-e 40 jon dhore. Passenger 41 jon hole bus lagbe 2 ta!
 *            (41 / 40 = 1.025 -> Ceil korle 2 ta bus).
 *  - Floor : Tomar kache 105 taka ache, 1 ta chocolate 20 taka. Tumi maximum 
 *            5 ta chocolate kinte parbe (105 / 20 = 5.25 -> Floor korle 5 ta).
 */