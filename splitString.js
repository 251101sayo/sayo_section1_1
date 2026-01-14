function splitString(text, delimiter) {
    return text.split(delimiter);
}
var fruits = 'apple,orange,strawberry';
console.log(splitString(fruits, ','));
// ['apple', 'orange', 'strawberry']
