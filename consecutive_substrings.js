function consecutiveSubstrings(string) {
  // Array to store all consecutive substrings
  const result = [];

  // Loop through each starting position in the string
  for (let i = 0; i < string.length; i++) {
    let currentSubstring = "";

    // Build substrings starting at index i
    for (let j = i; j < string.length; j++) {
      currentSubstring += string[j]; // add next character
      result.push(currentSubstring); // store substring
    }
  }

  return result;
}

if (require.main === module) {
  // add your own tests in here
  console.log("Expecting: ['a', 'ab', 'abc', 'b', 'bc', 'c']");
  console.log("=>", consecutiveSubstrings('abc'));

  console.log("");

  console.log("Expecting: ['a']");
  console.log("=>", consecutiveSubstrings('a'));
}

module.exports = consecutiveSubstrings;


