// 1. Raise a number to an integer power
function power(base, exponent) {
    let result = 1;

    for (let i = 0; i < Math.abs(exponent); i++) {
        result *= base;
    }

    return exponent < 0 ? 1 / result : result;
}

const base = Number(prompt("Enter the base:"));
const exponent = Number(prompt("Enter an integer exponent:"));
alert(`${base} raised to the power of ${exponent} = ${power(base, exponent)}`);

// 2. Find the greatest common divisor
function gcd(a, b) {
    a = Math.abs(a);
    b = Math.abs(b);

    while (b !== 0) {
        const remainder = a % b;
        a = b;
        b = remainder;
    }

    return a;
}

const first = Number(prompt("Enter the first integer:"));
const second = Number(prompt("Enter the second integer:"));
alert(`Greatest common divisor: ${gcd(first, second)}`);

// 3. List prime factors in ascending order
function primeFactors(number) {
    const factors = [];

    for (let divisor = 2; divisor * divisor <= number; divisor++) {
        while (number % divisor === 0) {
            factors.push(divisor);
            number /= divisor;
        }
    }

    if (number > 1) {
        factors.push(number);
    }

    return factors.join(" * ");
}

const number = Number(prompt("Enter an integer greater than 1:"));
alert(`${number} = ${primeFactors(number)}`);

// 4. Find the Fibonacci number at a given position
function fibonacci(position) {
    let previous = 1;
    let current = 1;

    for (let i = 3; i <= position; i++) {
        const next = previous + current;
        previous = current;
        current = next;
    }

    return current;
}

const position = Number(prompt("Enter a Fibonacci position starting from 1:"));
alert(`Fibonacci number at position ${position}: ${fibonacci(position)}`);