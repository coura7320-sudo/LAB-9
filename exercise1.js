function createPromise() {
    return new Promise((resolve) => {
        setTimeout(() => {
            resolve("Promise completed!");
        }, 2000);
    });
}


createPromise().then(message => {
    console.log(message);
});

function randomPromise() {
    return new Promise((resolve, reject) => {
        const random = Math.random();

        if (random > 0.5) {
            resolve("Operation successful!");
        } else {
            reject("Operation failed!");
        }
    });
}


randomPromise()
    .then(message => console.log("✓", message))
    .catch(error => console.error("✗", error));

function step2(previousResult) {
    return new Promise(resolve => {
        setTimeout(() => {
            console.log("Step 2: Cooking");
            resolve("Food is cooked");
        }, 1000);
    });
}

function step3(previousResult) {
    return new Promise(resolve => {
        setTimeout(() => {
            console.log("Step 3: Plating");
            resolve("Meal is ready!");
        }, 1000);
    });
}


step1()
    .then(step2)
    .then(step3)
    .then(final => console.log("Final result:", final));    

function loadPosts() {
    return new Promise(resolve => {
        setTimeout(() => {
            resolve(["Post a", "Post b", "Post c"]);
        }, 1000);
    });
}

function loadComments() {
    return new Promise(resolve => {
        setTimeout(() => {
            resolve(42);
        }, 1500);
    });
}

Promise.all([loadUsers(), loadPosts(), loadComments()])
    .then(([users, posts, comments]) => {
        console.log("Users:", users);
        console.log("Posts:", posts);
        console.log("Comments:", comments);
    });   