// Function to add income
function addIncome(amount, currentTotal) {
  return currentTotal + amount;
}

// Function to add expense
function addExpense(amount, currentTotal) {
  return currentTotal - amount;
}

// Function to calculate savings
function calculateSavings(income, expenses) {
  return income - expenses;
}

// Function to check if budget is balanced
function isBudgetBalanced(income, expenses) {
  return income >= expenses;
}

// Function to project monthly budget over time
function projectMonthlyBudget(income, expenses, months) {
  const monthlySavings = calculateSavings(income, expenses);
  return monthlySavings * months;
}

// Example usage
let budget = 0;
budget = addIncome(2500, budget);   // Add salary
budget = addExpense(600, budget);   // Subtract rent
console.log("Current budget:", budget);

console.log("Savings:", calculateSavings(2500, 600)); // 1900
console.log("Balanced?", isBudgetBalanced(2500, 600)); // true
console.log("Projected savings (6 months):", projectMonthlyBudget(2500, 600, 6)); // 11400