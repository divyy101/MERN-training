const numbers = [10, 20, 30, 40, 50, 60, 70, 80, 90, 100];

numbers.push(110)
numbers.pop()
numbers.shift()
numbers.unshift(9)

numbers.splice(2, 5)
console.log(numbers)
console.log(numbers.length)
console.log(numbers.indexOf( 90))
console.log(numbers.includes( 50))

console.log(numbers.slice(2, 3))
