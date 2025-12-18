function test(input) {
    console.log('Hello')
    let arr = [...input]
    let table = new Map()
    for (let i=0; i<arr.length; i++) {
        let isD = arr[i] == arr[i+1] ? arr[i] + arr[i+1] : arr[i]
        let t = arr.;
        if (!table.has(isD)) {
            table.set(isD, t.length)
        }
    }
    table.forEach((a,b) => console.log(a,b))
}

test('good odd food')
/**
 * g 1
 * oo 2
 * d 2
 * _ 2
 * o 1
 * dd 1
 * f 1
 */
