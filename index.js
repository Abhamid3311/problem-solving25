/* 🔰 Day 3: String Manipulation
//* 1.Reverse a string without using .reverse().

const revString = (str) => {
  let revtext = "";
  for (let i = str.length - 1; i > 0; i--) {
    revtext += str[i];
  }
  return revtext;
};
console.log(revString("Hello"));

//* 2. Check if a string is a palindrome.
const checkPallindrom = (str) => {
  let revtext = "";
  for (let i = str.length - 1; i >= 0; i--) {
    revtext += str[i];
  }

  return revtext === str;
};
console.log(checkPallindrom("ala"));
console.log(checkPallindrom("lolu"));

//* 3.Count the number of vowels in a string.
const countVowel = (str) => {
  let vowel = "AEIOUaeiou";
  let count = 0;

  for (let i = 0; i < str.length; i++) {
    for (let j = 0; j < vowel.length; j++) {
      if (vowel[j] === str[i]) {
        count += 1;
      }
    }
  }

  return count;
};
console.log(countVowel("Orange"));

//* Replace all spaces in a string with -.

const removeSpace = (str) => {
  let newStr = "";

  for (let i = 0; i < str.length; i++) {
    if (str[i] === " ") {
      newStr += "-";
    } else {
      newStr += str[i];
    }
  }
  return newStr;
};
console.log(removeSpace("Orange is red"));


//* Capitalize the first letter of each word.
str = "Orange is red";

const res = str
  .split(" ")
  .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
  .join(" ");




🔰 Day 4: Object Manipulation


Create a function that takes an object and returns all keys.

Count the frequency of each word in a sentence using an object.

Convert an array of strings into an object with key as value length.

Merge two objects into one.

Find the property with the highest value in an object. */



const capitalizedFirstWord = (str) => {
  let newStr = "";

  for (let i = 0; i < str.length; i++) {
    if (str[i] === " ") {
      newStr += "-";
    } else {
      newStr += str[i];
    }
  }

  return newStr;
};


