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

