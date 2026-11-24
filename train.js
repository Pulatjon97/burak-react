// TASK - Z
function sumEvens(numbers) { // Defines sum evens; other code calls it to run this step.
  return numbers // Sends this value back to the function caller.
    .filter((number) => number % 2 === 0) // Keeps only the list items that pass this check.
    .reduce((sum, number) => sum + number, 0); // Combines the list items into one result, such as a count or total.
} // Closes the current function, condition, or object.

console.log(sumEvens([1, 2, 3])); // 2
// TEST 2
// TASK - Y

// function findIntersection(arr1, arr2) {
//   return arr1.filter((value) => arr2.includes(value));
// }

// console.log(findIntersection(["apple", "banana", "cherry"], ["cherry", "banana", "grape"]));
// // ["banana", "cherry"]





// TASK - X

// function countOccurrences(obj, key) {
//   let count = 0;

//   for (const k in obj) {
//     if (k === key) count++;

//     if (typeof obj[k] === "object" && obj[k] !== null) {
//       count += countOccurrences(obj[k], key);
//     }
//   }

//   return count;
// }

// console.log(
//   countOccurrences(
//     { name: "Ali", pet: { name: "Rex", age: 3 }, car: { brand: "BMW", owner: { name: "Vali" } } },
//     "name"
//   )
// ); // 3

//  yarn train