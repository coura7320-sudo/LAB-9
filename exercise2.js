document.getElementById("loadPostBtn").addEventListener("click", function() {
    const container = document.getElementById("postContainer");
    container.innerHTML = "<p class='loading'>Loading...</p>";

    fetch("https://jsonplaceholder.typicode.com/posts/1")
        .then(response => response.json())
        .then(post => {
            container.innerHTML = `
                <h3>Title: ${post.title}</h3>
                <p>Body: ${post.body}</p>
            `;
        })
        .catch(() => {
            container.innerHTML = "<p class='error'>Failed to load post.</p>";
        });
});

document.getElementById("loadUsersBtn").addEventListener("click", function() {
    const container = document.getElementById("usersContainer");
    container.innerHTML = "<p class='loading'>Loading users...</p>";

    fetch("https://jsonplaceholder.typicode.com/users?_limit=5")
        .then(resp => resp.json())
        .then(users => {
            container.innerHTML = "";
            users.forEach(user => {
                container.innerHTML += `
                    <div class='user-card'>
                        <strong>Name:</strong> ${user.name}<br>
                        <strong>Email:</strong> ${user.email}<br>
                        <strong>Phone:</strong> ${user.phone}
                    </div>
                `;
            });
        })
        .catch(() => {
            container.innerHTML = "<p class='error'>Failed to load users.</p>";
        });
});

document.getElementById("searchPostBtn").addEventListener("click", async function() {
    const id = document.getElementById("postIdInput").value;
    const resultDiv = document.getElementById("searchResult");

    if (!id || id < 1 || id > 100) {
        resultDiv.innerHTML = "<p class='error'>Please enter a valid ID (1–100)</p>";
        return;
    }

    resultDiv.innerHTML = "<p class='loading'>Searching...</p>";

    try {
        const response = await fetch(`https://jsonplaceholder.typicode.com/posts/${id}`);

        if (!response.ok) {
            throw new Error("Post not found!");
        }

        const post = await response.json();

        resultDiv.innerHTML = `
            <h3>${post.title}</h3>
            <p>${post.body}</p>
        `;
    } catch (error) {
        resultDiv.innerHTML = `<p class="error">${error.message}</p>`;
    }
});


function loadUsers() {
    return new Promise(resolve => {
        setTimeout(() => {
            resolve(["User 1", "User 2", "User 3"]);
        }, 2000);
    });
}
