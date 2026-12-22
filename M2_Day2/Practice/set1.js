 // Q1
function evenOrOdd(n) {
    return n % 2 === 0 ? "even" : "odd";
}
console.log("Question 1");
console.log(`${7} : ${evenOrOdd(7)} number`);
console.log(`${14} : ${evenOrOdd(14)} number`);
console.log("----------------------------------------------------------");


// Q2
console.log("Question 2");
for (let i = 1; i <= 30; i++) {
    if (i % 3 === 0 && i % 5 === 0) {
        console.log("FizzBuzz");
    }
    else if (i % 3 === 0) {
        console.log("Fizz");
    }
    else if (i % 5 === 0) {
        console.log("Buzz");
    }
    else {
        console.log(i);
    }
}
console.log("----------------------------------------------------------");


// Q3
function makeWallet(ini) {
    let balance = ini;

    return {
        add(x) {
            balance += x;
        },

        spend(x) {
            if (x > balance) {
                return false;
            }

            balance -= x;
            return true;
        },

        balance() {
            return balance;
        }
    };
}

console.log("Question 3");
const wallet = makeWallet(100);
wallet.add(50);
console.log(`Spend 500: ${wallet.spend(500)}`);
console.log(`Spend 30: ${wallet.spend(30)}`);
console.log(`Current Balance: ${wallet.balance()}`);
console.log("----------------------------------------------------------");
