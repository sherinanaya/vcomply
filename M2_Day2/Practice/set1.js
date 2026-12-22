// Q1: % gives the remainder. Even numbers leave 0 when divided by 2.
function evenOrOdd(n) {
  return n % 2 === 0 ? "even" : "odd";
}
console.log(evenOrOdd(7)); // odd

// Q2: check "both" first, or it would never be reached
for (let i = 1; i <= 30; i++) {
  if (i % 3 === 0 && i % 5 === 0) console.log("FizzBuzz");
  else if (i % 3 === 0) console.log("Fizz");
  else if (i % 5 === 0) console.log("Buzz");
  else console.log(i);
}

// Q3: balance lives inside the function, so outside code can't touch it
function makeWallet(start) {
  let balance = start;
  return {
    add(x) { balance += x; },
    spend(x) {
      if (x > balance) return false; // refuse
      balance -= x;
      return true;
    },
    balance() { return balance; }
  };
}
const wallet = makeWallet(100);
wallet.add(50);
console.log(wallet.spend(500)); // false
console.log(wallet.spend(30));  // true
console.log(wallet.balance());  // 120