export function isPrimeThird(start: number, end: number): number[] {
    if (end < 2 || start > end) {
        return [];
    }
    
    const isPrime = new Array(end + 1).fill(true);

    isPrime[0] = false;
    isPrime[1] = false;

    const limit = Math.floor(Math.sqrt(end));

    for (let i = 2; i <= limit; i++) {
        if (!isPrime[i]) continue;

        for (let j = i * i; j <= end; j += i) {
            isPrime[j] = false;
        }
    }

    const primes: number[] = [];

    for (let num = Math.max(2, start); num <= end; num++) {
        if (isPrime[num]) {
            primes.push(num);
        }
    }

    return primes;
}