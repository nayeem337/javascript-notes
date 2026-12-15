/**
 * ============================================================================
 *       REAL-WORLD MINI PROJECT: BMI (BODY MASS INDEX) CALCULATOR
 * ============================================================================
 * Concept: Health & Fitness app-e ekjon manusher ojon (weight) ar ucchota
 *          (height) onujayi she fit naki underweight/overweight ta ber korar
 *          jonno BMI Calculator use hoy.
 *
 * BMI Formula:
 *      BMI = weight (kg) / (height (meter) * height (meter))
 *      (JS-e power operator diye: `weight / (height ** 2)`)
 *
 * Standard WHO BMI Categories (Multi-Level Condition):
 *  - BMI < 18.5               --> Underweight (Ojon kom)
 *  - BMI >= 18.5 && BMI <= 24.9 --> Normal / Healthy Weight (Ekdom Fit!)
 *  - BMI >= 25 && BMI <= 29.9   --> Overweight (Ojon ektu beshi)
 *  - BMI >= 30                  --> Obese (Otyadhik ojon - Doctor consult)
 * ============================================================================
 */

// Step 1: User-er Weight (kg) ar Height (Meter-e) Input
const weightKg = 68;
const heightMeters = 1.70;     // Note: 5 feet 7 inch ≈ 1.70 meter

// Step 2: BMI Calculate kora
const rawBmi = weightKg / (heightMeters ** 2);
const bmi = parseFloat(rawBmi.toFixed(2));   // Dosomik-er por 2 ghor (23.53)

console.log("Your BMI Score is:", bmi);

// Step 3: Multi-Level Condition diye Health Status Check
if (bmi < 18.5) {
    console.log("Status: You are Underweight. Nutritious khabar beshi khan!");
}
else if (bmi >= 18.5 && bmi <= 24.9) {
    console.log("Status: You are Normal & Healthy! Keep it up.");
}
else if (bmi >= 25 && bmi <= 29.9) {
    console.log("Status: You are Overweight. Regular exercise shuru korun.");
}
else {
    console.log("Status: You are Obese. Please consult a doctor/nutritionist.");
}


/**
 * BONUS REAL-WORLD HELPER: FEET & INCH THEKE METER-E CONVERT KORA
 * ----------------------------------------------------------------------------
 * Real Life-e amra height "5 feet 8 inch" boli, meter-e boli na!
 * Conversion Formula:
 *  - 1 foot = 12 inches
 *  - 1 inch = 0.0254 meters
 */

const feet = 5;
const inch = 8;
const totalInches = (feet * 12) + inch;        // (5 * 12) + 8 = 68 inches
const convertedHeightInMeters = totalInches * 0.0254; // 68 * 0.0254 = 1.7272 m

const userWeight = 82;
const userBmi = parseFloat((userWeight / (convertedHeightInMeters ** 2)).toFixed(2));

console.log("\n--- Converted Feet/Inch Result ---");
console.log("Height in Meters:", convertedHeightInMeters.toFixed(2)); // 1.73 m
console.log("Calculated BMI:", userBmi);                              // 27.49 (Overweight)