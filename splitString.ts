function splitString(text: string, delimiter: string): string[] {
  return text.split(delimiter);
}
const fruits = 'apple,orange,strawberry';
console.log(splitString(fruits, ',')); 
// ['apple', 'orange', 'strawberry']
