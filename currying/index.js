


function stupid (x) {
    return (y) => `Fuck ${x} ${y}`
}

stupid('you')('fuckface')

function* gen(arr) {
    for (let a of arr) yield a
}

// Fannie Mae first test
let object1 = {
    name: "",
    index: 0
}
let object2 = object1;
object2.index = object1.index++;
console.log(object1.index);
console.log(object2.index);