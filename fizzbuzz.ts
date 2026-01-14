function fizzBuzz(num: number): string | number {
  if (num % 15 === 0) return "FizzBuzz"; // 3と5の倍数
  if (num % 3 === 0) return "Fizz";      // 3の倍数
  if (num % 5 === 0) return "Buzz";      // 5の倍数
  return num;                             // それ以外
}

// 1～100まで出力
for (let i = 1; i <= 100; i++) {
  console.log(fizzBuzz(i));
}
