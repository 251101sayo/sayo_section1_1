//1
const numbers: number[] = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];

function getMaxValue(array: number[]): number {
  let max = array[0];

  for (let i = 1; i < array.length; i++) {
    if (array[i] > max) {
      max = array[i];
    }
  }
  return max;
}

console.log(getMaxValue(numbers));

//2
function fizzBuzz(num: number): string | number {
  if (num % 15 === 0) return "FizzBuzz"; 
  if (num % 3 === 0) return "Fizz";      
  if (num % 5 === 0) return "Buzz";      
  return num;                            
}


for (let i = 1; i <= 100; i++) {
  console.log(fizzBuzz(i));
}

//3
function reverseString(str: string): string {
  return str.split('').reverse().join('');
}

console.log(reverseString("baseball")); 

//4
function splitString(text: string, delimiter: string): string[] {
  return text.split(delimiter);
}
const fruits = 'apple,orange,strawberry';
console.log(splitString(fruits, ',')); 
