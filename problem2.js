/* 🔰 Day 1: JS Basics – Variables, Loops, Functions

- //* Write a function that returns the square of a number.
const squireNumber = (num) => {
  return num * num;
};
*! console.log(squireNumber(5));

- //* Write a function to check if a number is even or odd.
const evenOddCheck = (num1) => {
  if (num1 % 2 === 0) {
    return "Even";
  } else {
    return "Odd";
  }
};
console.log(evenOddCheck(8));

- //* Write a function to print all numbers from 1 to n.
const printNumber = (n) => {
  for (let i = 1; i <= n; i++) {
    console.log(i);
  }
};
printNumber(7);

- //* Write a function that returns the sum of numbers in an array.

const arr = [1, 2, 5, 7];

const sum = (arr) => {
  let result = 0;

  for (let i = 0; i < arr.length; i++) {
    result += arr[i];
  }
  return result;
};
console.log(sum(arr));

const res = arr.reduce((sum, acc) => sum+acc, 0);

- //* Write a function that counts how many times a letter appears in a string. 
const checkLetter = (text, letter) => {
  let result = 0;
  for (let i = 0; i < text.length; i++) {
    if (text[i] == letter) {
      result += 1;
    }
  }
  return result;
};

const text = "Hello Dear Lullu";
const letter = "l";

console.log(checkLetter(text, letter));
*/

/* 🔰 Day 2: Array Basics


//* Find the maximum number in an array.
const findLarge = () => {
  let large = 0;
  for (let i = 0; i < arr1.length; i++) {
    if (large < arr1[i]) {
      large = arr1[i];
    }
  }
  return large;
};
console.log(findLarge(arr1));


//* Remove duplicates from an array.

/const resu = [...new Set(arr1)]; //Remove duplicate

const removeDuplicate = (arr1) => {
  let uniqArr = [];

  for (let i = 0; i < arr1.length; i++) {
    let exist = false;

    for (let j = 0; j < uniqArr.length; j++) {
      if (arr1[i] === arr1[j]) {
        exist = true;
        break;
      }
    }

    if (!exist) {
      uniqArr.push(arr1[i]);
    }
  }

  return uniqArr;
};

console.log(removeDuplicate(arr1));



//* Reverse an array manually.

const rev = arr1.reverse();

const revArr = (arr) => {
  let revArr = [];

  for (let i = arr.length - 1; i >= 0; i--) {
    revArr.push(arr[i]);
  }

  return revArr;
};

console.log(revArr(arr1));


//* Count how many  numbers are in an array.
const arr1 = [5, "hamid", "t", 8, 2];

const countNumberInArray = (arr1) => {
  let count = 0;
  for (let i = 0; i < arr1.length; i++) {
    if (typeof arr1[i] == "number") {
      count += 1;
    }
  }
  return count;
};

console.log(countNumberInArray(arr1));



//* Count how many even numbers are in an array.

const arr1 = [5, 4, 9, 8, 7, 8, 4];

const countEvenNumberInArray = (arr1) => {
  let count = 0;
  for (let i = 0; i < arr1.length; i++) {
    if (arr1[i] % 2 == 0) {
      count += 1;
    }
  }
  return count;
};

console.log(countEvenNumberInArray(arr1));


//* Find the second largest number in an array. */

/* function secondLargest(arr) {
  if (arr.length < 2) return null;

  let largest = -Infinity;
  let second = -Infinity;

  for (let i = 0; i < arr.length; i++) {
    let num = arr[i];

    if (num > largest) {
      second = largest;
      largest = num;
    } else if (num > second && num < largest) {
      second = num;
    }
  }

  return second;
}

// Example
console.log(secondLargest([5, 8, 2, 10, 7])); // 8 */

//Write a function that returns the sum of numbers in an array.

const arr1 = [5, 6, 8, 7, 2, 4, 4, 8];

const getSumOfArray = (arr) => {
  let sum = 0;

  for (let i = 0; i < arr.length; i++) {
    sum += arr[i];
  }
  return sum;
};

const removeDupli = (arr) => {
  let unique = [];

  for (let i = 0; i < arr.length; i++) {
    if (!unique.includes(arr[i])) {
      unique.push(arr[i]);
    }
  }
  return unique
};

const sum = arr1.reduce((total, per) => total + per, 0);
const remDuplicate = [...new Set(arr1)];

// console.log("Total:", remDuplicate);

console.log(removeDupli(arr1));
