describe('multiplyBy', () => {
  
  /* ADD CODE TO ALLOW TESTS TO PASS
     DO NOT CHANGE TESTS */
  it('should double correctly for sync fn', () => {
    const double = syncMultiplyBy(2)
    return assert(double(2) === 4)
  });
  
  it('should triple correctly for sync fn', () => {
    const triple = syncMultiplyBy(3)
    return assert(triple(4) === 12)
  });

  
  it('should double correctly for async fn', () => {
    const double = multiplyBy(2)
    return double(2).then(res => assert(res === 4))
  });
  
  it('should triple correctly for async fn', () => {
    const triple = multiplyBy(3)
    return triple(2).then(res => assert(res === 6))
  });

  function syncMultiplyBy (n) {
    return (m) => n * m;
  }
  
  function multiplyBy (n) {
    return (m) => new Promise((res) => res(syncMultiplyBy(n)(m)))
  }
  /*
    given a min and max, double each integer, using multiplyBy, within the inclusive range and return 
    the sum of all previously doubled values
   
    Constraints:
      - Can only make calls to multiplyBy in a serial manner
       - Can not use Promise.all

  */
  function sumByDouble(min, max) {
    let promise = Promise.resolve(0);
    for (let i = min; i <= max; i++) {
      promise = promise.then(acc => multiplyBy(2)(i).then(val => acc + val));
    }
    return promise;
  }

  it('should sum by double using async', () => {
    return sumByDouble(1, 5).then(res => assert(res === 30))
  })

})



mocha.run()

// Mongo Code test
// [
//     {
//       "id": 1,
//       "name": "John",
//       "age": 24
//     },
//     {
//       "id": 2,
//       "name": "Doe",
//       "age": 24
//     },
//     {
//       "id": 3,
//       "name": "foo",
//       "age": 29
//     },
//     {
//       "id": 4,
//       "name": "bar",
//       "age": 30
//     }
//   ]

//   db.collection.find({
//     name: "bar"
//   },
//   {
//     "_id": 0,
//     age: 1
//   })