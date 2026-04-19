function getNumbers(min, max) {
  // перевірка, що параметри - це числа
  if (typeof min !== "number" || typeof max !== "number") {
    return "Not a number";
  }
  
  let sum = 0;

  for (let i = max; i >= min; i--) {
    console.log(i);
    if (i % 2 === 0) {
      sum += i; // sum = sum + i;
    }
  }
  return sum;
}

console.log(getNumbers(1, 10));
// console.log(getNumbers(5, 50));
// console.log(getNumbers("123", 1));