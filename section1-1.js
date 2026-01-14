//1
var numbers = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];
function getMaxValue(array) {
    var max = array[0];
    for (var i = 1; i < array.length; i++) {
        if (array[i] > max) {
            max = array[i];
        }
    }
    return max;
}
console.log(getMaxValue(numbers));
//2
function fizzBuzz(num) {
    if (num % 15 === 0)
        return "FizzBuzz";
    if (num % 3 === 0)
        return "Fizz";
    if (num % 5 === 0)
        return "Buzz";
    return num;
}
for (var i = 1; i <= 100; i++) {
    console.log(fizzBuzz(i));
}
//3
function reverseString(str) {
    return str.split('').reverse().join('');
}
console.log(reverseString("baseball"));
//4
function splitString(text, delimiter) {
    return text.split(delimiter);
}
var fruits = 'apple,orange,strawberry';
console.log(splitString(fruits, ','));
