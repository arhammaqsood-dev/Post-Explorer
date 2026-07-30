const postsContainer = document.getElementById("products");
const details = document.getElementById("details");

const searchInput = document.getElementById("searchInput");
const searchBtn = document.getElementById("searchBtn");


// Get All Posts

async function loadPosts() {

    try {

        const response = await fetch(
            "https://dummyjson.com/posts"
        );

        const data = await response.json();

        displayPosts(data.posts);

    }
    catch (error) {

        postsContainer.innerHTML =
            "<p>Failed to load posts</p>";

    }

}

// Show Posts

function displayPosts(posts) {

    postsContainer.innerHTML = "";
    posts.forEach(post => {

        const card = document.createElement("div");
        card.className = "product-card";

        card.innerHTML = `

            <h3>${post.title}</h3>

            <p>
            ${post.body.substring(0, 87)}...
            </p>

        `;


        card.onclick = () => {

            loadSinglePost(post.id);

        };


        postsContainer.appendChild(card);


    });

}



// Get Single Post

async function loadSinglePost(id) {


    const response = await fetch(

        `https://dummyjson.com/posts/${id}`

    );


    const post = await response.json();



    details.innerHTML = `
                    <h2>${post.title}</h2>
                     <p> ${post.body}</p>
                       
                     <hr>
                     <h3>Post Info</h3>
                     <p>
         Likes: ${post.reactions.likes}
        </p>


        <p>
         Dislikes: ${post.reactions.dislikes}
        </p>


        <p>
        Tags:
        ${post.tags.join(", ")}
        </p>


        <p>
        User ID:
        ${post.userId}
        </p> `;
}

// Search Posts

async function searchPosts() {


    const value = searchInput.value.trim();


    if (value === "") {

        loadPosts();

        return;

    }



    const response = await fetch(

        `https://dummyjson.com/posts/search?q=${value}`

    );


    const data = await response.json();


    displayPosts(data.posts);


}



// Button Search

searchBtn.addEventListener(
    "click",
    searchPosts
);



// Enter Search

searchInput.addEventListener(
    "keyup",
    (e) => {

        if (e.key === "Enter") {

            searchPosts();

        }

    }
);



// First Load

loadPosts();
