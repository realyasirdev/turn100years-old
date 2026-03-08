
// Function to calculate year when user will turn 100
function calculate100() {
    // Name fixed
    let name = "user";

    // User se age poochna
    let age = prompt("Enter your age:");

    // Check if user entered valid number
    if(age === null || age === "" || isNaN(age)) {
        alert("Please enter a valid number for age!");
        return;
    }

    // Current year
    let currentYear = new Date().getFullYear();

    // Year when 100
    let yearWhen100 = currentYear + (100 - Number(age));

    // Show result
    alert("Hello " + name + "! You will turn 100 years old in the year " + yearWhen100 + ".");
}