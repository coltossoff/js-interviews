function solution(s) {
    try {
        let step = s.split('01').filter(f=>f!='').toString().length
        return step
    } catch (error) {
        console.error(error)
    }
}
// If adjacent values in a string are 0 and 1 remove them
// string can have 0, 1, *
// return length of final string
console.log(solution('01'))
console.log(solution('01010'))
console.log(solution('111*0000'))
console.log(solution('111*0100'))