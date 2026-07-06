# isPalindrome

A small JavaScript function that checks whether a string is a palindrome,
ignoring letter case and any non-alphanumeric characters (spaces,
punctuation, etc).

## Usage

```js
const isPalindrome = require('./index.js');

isPalindrome('racecar'); // true
isPalindrome('A man, a plan, a canal: Panama'); // true
isPalindrome('hello'); // false
```

The function lowercases the input, strips out everything except letters
and digits, and then checks whether the resulting string reads the same
forwards and backwards.

## Running the tests

```
npm test
```

This runs `test.js`, which contains test cases for:
- A simple palindrome (`"racecar"`)
- A phrase-style palindrome with punctuation, spaces, and mixed case
  (`"A man, a plan, a canal: Panama"`)
- A clear non-palindrome (`"hello"`)
- A couple of edge cases (empty string, single character)

Each test prints `PASS` or `FAIL`, and the process exits with a non-zero
status code if any test fails.
