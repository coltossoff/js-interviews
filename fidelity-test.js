// Given a list of non-negative integers nums, arrange them such that they form the largest number and return it.
// Since the result may be very large, so you need to return a string instead of an integer.
// Input: [3,30,34,5,9]
// Output which is: (9543330)

var input =  [3,30,34,5,9];

var work = new Array();
input.forEach(i => {
    let temp = String(i);
    // console.log(temp, typeof temp, work)
    if(temp.length > 1) {
        for(let t of temp) {
            work.push(t)
        }
    } else {
        work.push(i)
    }
});
console.log(work.sort((a,b) => b-a));
