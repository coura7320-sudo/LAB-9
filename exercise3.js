async function fetchUser(userId) {
    const response = await fetch(`https://jsonplaceholder.typicode.com/users/${userId}`);

    if (!response.ok) {
        throw new Error("User not found");
    }

    return response.json();
}
async function fetchUserPosts(userId) {
    const response = await fetch(`https://jsonplaceholder.typicode.com/posts?userId=${userId}`);

    if (!response.ok) {
        throw new Error("Failed to load posts");
    }

    return response.json();
}
function displayUserProfile(user) {
    contentDiv.innerHTML = `
        <div class="profile">
            <h2>${user.name}</h2>
            <p><strong>Email:</strong> ${user.email}</p>
            <p><strong>Phone:</strong> ${user.phone}</p>
            <p><strong>Website:</strong> ${user.website}</p>
            <p><strong>Company:</strong> ${user.company.name}</p>
        </div>
    `;
}

function displayPosts(posts) {
    contentDiv.innerHTML += `<h3>${posts.length} posts by this user</h3>`;

    posts.forEach(post => {
        contentDiv.innerHTML += `
            <div class="post">
                <h4>${post.title}</h4>
                <p>${post.body}</p>
                <small>Post ID: ${post.id}</small>
            </div>
        `;
    });
}
