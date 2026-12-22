
// Q1
console.log("Question 1");
const wait = ms => new Promise(done => setTimeout(done, ms));
for (const item of [3, 2, 1, "Go"]) {
    console.log(item);
    await wait(1000);
}
console.log("----------------------------------------------------------");

async function getUser(id) {
    const res = await fetch(`https://jsonplaceholder.typicode.com/users/${id}`);
    if (!res.ok) {
        throw new Error(`HTTP ${res.status}`);
    }

    return res.json();
}


// Q2
console.log("Question 2");
const user = await getUser(1);
console.log(`Name: ${user.name}`);
console.log(`City: ${user.address.city}`);
console.log("----------------------------------------------------------");


// Q3
console.log("Question 3");
const users = await Promise.all([
    getUser(1),
    getUser(2),
    getUser(3)
]);

users.map(u => console.log(`Name: ${u.name}`));
console.log("----------------------------------------------------------");


// Q4
console.log("Question 4");
try {
    await getUser(999);
} catch (err) {
    console.log("Sorry, that user was not found.");
    console.log(`Error: ${err.message}`);
}
console.log("----------------------------------------------------------");
