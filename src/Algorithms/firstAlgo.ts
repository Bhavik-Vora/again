function isPrimeOne(num: number): boolean {
  if (num < 2) return false;
  if (num === 2) return true;
  if (num % 2 === 0) return false;

  const limit = Math.floor(Math.sqrt(num));

  for (let i = 3; i <= limit; i += 2) {
    if (num % i === 0) {
      return false;
    }
  }

  return true;
}

export function firstAlgo(start: number, end: number): number[] {
  const primes: number[] = [];

  for (let num = Math.max(2, start); num <= end; num++) {
    if (isPrimeOne(num)) {
      primes.push(num);
    }
  }

  return primes;
}