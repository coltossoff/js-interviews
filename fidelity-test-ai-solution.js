// Given a list of non-negative integers nums, arrange them such that they form the largest number and return it.
// Since the result may be very large, so you need to return a string instead of an integer.
// Input: [3,30,34,5,9]
// Output which is: (9543330)

var input =  [3,30,34,5,9];

var result = input.map(String).sort((a, b) => (b + a) > (a + b) ? 1 : -1).join('');

// Handle edge case where the result is multiple zeros (e.g., "00")
console.log(result[0] === '0' ? '0' : result);