function calculateBMI(event) {
    // Stop the form from refreshing the page
    event.preventDefault();

    // Get input values
    var weight = document.getElementById("weight").value;
    var height = document.getElementById("height").value;

    // Convert values into numbers
    weight = parseFloat(weight);
    height = parseFloat(height);

    // Get result area
    var result = document.getElementById("result");

    // Check if values are valid
    if (weight > 0 && height > 0) {
        // Convert height from cm to meters
        var heightM = height / 100;

        // Calculate BMI
        var bmi = weight / (heightM * heightM);

        // Find category
        var category = "";
        if (bmi < 18.5) {
            category = "Underweight";
        } else if (bmi < 24.9) {
            category = "Normal weight";
        } else if (bmi < 29.9) {
            category = "Overweight";
        } else {
            category = "Obesity";
        }

        // Show result
        result.textContent = "Your BMI is " + bmi.toFixed(2) + " (" + category + ")";
    } else {
        result.textContent = "Please enter valid numbers.";
    }
}

// Attach the function to form submit
document.getElementById("bmiForm").addEventListener("submit", calculateBMI);
