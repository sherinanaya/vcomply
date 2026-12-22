
const API_URL = "https://jsonplaceholder.typicode.com/users/1";

// 1. CALLBACK APPROACH

function getUserCallback(callback) {
    fetch(API_URL)
        .then(response => {
            if (!response.ok) {
                throw new Error("Failed to fetch user");
            }
            return response.json();
        })
        .then(user => callback(null, user))
        .catch(error => callback(error, null));
}


// 2. PROMISE APPROACH

function getUserPromise() {
    return fetch(API_URL)
        .then(response => {
            if (!response.ok) {
                throw new Error("Failed to fetch user");
            }
            return response.json();
        });
}


// 3. ASYNC/AWAIT APPROACH

async function getUserAsync() {
    const response = await fetch(API_URL);

    if (!response.ok) {
        throw new Error("Failed to fetch user");
    }

    return await response.json();
}



async function main() {

    // CALLBACK
    console.log("\n----------- CALLBACK APPROACH -----------");

    await new Promise(resolve => {
        getUserCallback((error, user) => {
            if (error) {
                console.log("Error:", error.message);
            } else {
                console.log("Callback Result:");
                console.log("Name:", user.name);
                console.log("City:", user.address.city);
            }
            resolve();
        });
    });


    // PROMISE
    console.log("\n----------- PROMISE APPROACH -----------");

    try {
        const user = await getUserPromise();

        console.log("Promise Result:");
        console.log("Name:", user.name);
        console.log("City:", user.address.city);

    } catch (error) {
        console.log("Error:", error.message);
    }


    // ASYNC/AWAIT
    console.log("\n----------- ASYNC/AWAIT APPROACH -----------");

    try {
        const user = await getUserAsync();

        console.log("Async/Await Result:");
        console.log("Name:", user.name);
        console.log("City:", user.address.city);

    } catch (error) {
        console.log("Error:", error.message);
    }

}

main();
