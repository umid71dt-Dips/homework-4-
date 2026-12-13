// 1. Sum of digits in number n (while loop)
function raqamlarYigindisi(n) {
    let num = Math.abs(n);
    let sum = 0;

    while (num > 0) {
        sum += num % 10;
        num = Math.floor(num / 10);
    }

    return sum;
}

console.log("raqamlarYigindisi(4729):", raqamlarYigindisi(4729)); // Expected: 22

// 2. Reverse number n (while loop)
function teskariSon(n) {
    const sign = n < 0 ? -1 : 1;
    let num = Math.abs(n);
    let reversed = 0;

    while (num> 0) {
        reversed = reversed * 10 + (num % 10);
        num = Math.floor(num / 10);
    }

    return reversed * sign;
}

console.log("teskariSon(1234):", teskariSon(1234)); // Expected: 4321

// 3. Count even numbers in array arr (for loop)
function juftlarSoni(arr) {
    let count = 0;

    for (let i = 0; i < arr.length; i++) {
        if (arr[i] % 2 === 0) {
            count++;
        }
    }

    return count;
}

console.log("juftlarSoni([1, 2, 3, 4, 6]):", juftlarSoni([1, 2, 3, 4, 6])); // Expected: 3

// 4. Calculate factorial n! (for loop)
function faktorial(n) {
    let result = 1;

    for (let i= 2; i<= n; i++) {
        result *= i;
    }

    return result;
}

console.log("faktorial(5):", faktorial(5)); // Expected: 120

// 5. Menu loop until user enters "0" (do...while loop)
function menyu() {
    let choice; 
    do {
        choice = prompt('Menu: "1" - Continue, "0" - Exit');
     } while ( choice !== "0");
    }

    // Note: promt() works in a browser; uncomment below only when testing in a browser console.
    // menyu();


    // 6. Print n Stars using a for loop
    function yulduzcha(n) {
        let stars = ""; 

        for (let i = 0; i < n; i++) {
            stars += "*";
        }

        console.log(stars);
        return stars;
    }

    yulduzcha(5); // Expected: *****