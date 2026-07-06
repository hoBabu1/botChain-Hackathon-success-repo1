const assert = require('assert');
const isPalindrome = require('./index.js');

function test(name, fn) {
  try {
    fn();
    console.log(`PASS: ${name}`);
  } catch (err) {
    console.error(`FAIL: ${name}`);
    console.error(err);
    process.exitCode = 1;
  }
}

test('simple palindrome "racecar"', () => {
  assert.strictEqual(isPalindrome('racecar'), true);
});

test('phrase palindrome with punctuation/spaces/mixed case', () => {
  assert.strictEqual(isPalindrome('A man, a plan, a canal: Panama'), true);
});

test('clear non-palindrome "hello"', () => {
  assert.strictEqual(isPalindrome('hello'), false);
});

test('empty string is a palindrome', () => {
  assert.strictEqual(isPalindrome(''), true);
});

test('single character is a palindrome', () => {
  assert.strictEqual(isPalindrome('a'), true);
});
