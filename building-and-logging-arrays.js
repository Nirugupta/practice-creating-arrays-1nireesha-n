/*
Tasks
Task 1: Create Arrays
Create two separate arrays using array literals for the following:
● An array of 5 grocery store items.
● An array of 3 numbers representing prices

Task 2: Access and Log the Values
Use console.log() to log the arrays.
1. Log the entire array of grocery items.
2. Log the entire array of prices.
3. Log three individual items of your choice.
4. Log two prices of your choice.
*/

let groceryItems = ["milk", "eggs", "bread", "sugar", "bananas"];
let prices = [11.99, 14.89, 10.69];
console.log(groceryItems);
console.log(prices);
for (let item = 2; item < groceryItems.length; item++) {
  console.log(`Grocery item is: ${groceryItems[item]}`);
}
for (let item = 0; item < 2; item++) {
  console.log(`Price is: ${prices[item]}`);
}
