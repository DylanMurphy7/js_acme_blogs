// Function 1
function createElemWithText(tag = "p", text = "", className) {
    const element = document.createElement(tag);
    element.textContent = text;

    if (className) {
        element.className = className;
    }

    return element;
}

// Function 2
function createSelectOptions(users) {
    if (!users) {
        return undefined;
    }

    const options = [];

    for (const user of users) {
        const option = document.createElement("option");
        option.value = user.id;
        option.textContent = user.name;
        options.push(option);
    }

    return options;
}

// Function 3
function toggleCommentSection(postId) {
    if (postId === undefined) {
        return undefined;
    }

    const section = document.querySelector(`section[data-post-id="${postId}"]`);

    if (section) {
        section.classList.toggle("hide");
    }

    return section;
}

// Function 4
function toggleCommentButton(postId) {
    if (postId === undefined) {
        return undefined;
    }

    const button = document.querySelector(`button[data-post-id="${postId}"]`);

    if (button) {
        if (button.textContent === "Show Comments") {
            button.textContent = "Hide Comments";
        } else if (button.textContent === "Hide Comments") {
            button.textContent = "Show Comments";
        }
    }

    return button;
}

// Function 5
function deleteChildElements(parentElement) {
    if (!(parentElement instanceof HTMLElement)) {
        return undefined;
    }
    let child = parentElement.lastElementChild;

    while (child) {
        parentElement.removeChild(child);
        child = parentElement.lastElementChild;
    }

    return parentElement;
}

// Function 6
function addButtonListeners() {
    const buttons = document.querySelectorAll("main button");

    for (const button of buttons) {
        const postId = button.dataset.postId;

        if (postId) {
            button.commentListener = function(event) {
                toggleComments(event, postId);
            };

            button.addEventListener("click", button.commentListener);
        }
    }

    return buttons;
}

// Function 7
function removeButtonListeners() {
    const buttons = document.querySelectorAll("main button");

    for (const button of buttons) {
        const postId = button.dataset.postId;

        if (postId) {
            button.removeEventListener("click", button.commentListener);
        }
    }

    return buttons;
}

// Function 8
function createComments(comments) {
    if (!comments) {
        return undefined;
    }

    const fragment = document.createDocumentFragment();

    for (const comment of comments) {
        const article = document.createElement("article");
        const title = createElemWithText("h3", comment.name);
        const body = createElemWithText("p", comment.body);
        const email = createElemWithText("p", `From: ${comment.email}`);

        article.append(title, body, email);
        fragment.append(article);
    }

    return fragment;
}

// Function 9
function populateSelectMenu(users) {
    if (!users) {
        return undefined;
    }

    const selectMenu = document.querySelector("#selectMenu");
    const options = createSelectOptions(users);

    for (const option of options) {
        selectMenu.append(option);
    }

    return selectMenu;
}

// Function 10
async function getUsers() {
    try {
        const response = await fetch("https://jsonplaceholder.typicode.com/users");
        const users = await response.json();

        return users;
    } catch (error) {
        console.log(error);
    }
}

// Function 11
async function getUserPosts(userId) {
    if (userId === undefined) {
        return undefined;
    }
    
    try {
        const response = await fetch(`https://jsonplaceholder.typicode.com/posts?userId=${userId}`);
        const posts = await response.json();

        return posts;
    } catch (error) {
        console.log(error);
    }
}

// Function 12
async function getUser(userId) {
    if (userId === undefined) {
        return undefined;
    }

    try {
        const response = await fetch(`https://jsonplaceholder.typicode.com/users/${userId}`);
        const user = await response.json();

        return user;
    } catch (error) {
        console.log(error);
    }
}

// Function 13
async function getPostComments(postId) {
    if (postId === undefined) {
        return undefined;
    }

    try {
        const response = await fetch(`https://jsonplaceholder.typicode.com/comments?postId=${postId}`);
        const comments = await response.json();

        return comments;
    } catch (error) {
        console.log(error);
    }
}

// Function 14
async function displayComments(postId) {
    if (postId === undefined) {
        return undefined;
    }

    const section = document.createElement("section");
    section.dataset.postId = postId;
    section.classList.add("comments", "hide");

    const comments = await getPostComments(postId);
    const fragment = createComments(comments);

    section.append(fragment);

    return section;
}

// Function 15
async function createPosts(posts) {
    if (!posts) {
        return undefined;
    }

    const fragment = document.createDocumentFragment();

    for (const post of posts) {
        const article = document.createElement("article");
        const title = createElemWithText("h2", post.title);
        const body = createElemWithText("p", post.body);
        const postId = createElemWithText("p", `Post ID: ${post.id}`);

        const author = await getUser(post.userId);
        const authorInfo = createElemWithText("p", `Author: ${author.name} with ${author.company.name}`);
        const catchPhrase = createElemWithText("p", author.company.catchPhrase);

        const button = createElemWithText("button", "Show Comments");
        button.dataset.postId = post.id;

        const section = await displayComments(post.id);

        article.append(title, body, postId, authorInfo, catchPhrase, button, section);
        fragment.append(article);
    }

    return fragment;
}

// Function 16
async function displayPosts(posts) {
    const main = document.querySelector("main");
    let element;

    if (posts) {
        element = await createPosts(posts);
    } else {
        element = createElemWithText("p", "Select an Employee to display their posts.", "default-text");
    }

    main.append(element);

    return element;
}

// Function 17
function toggleComments(event, postId) {
    if (!event || !event.target || postId === undefined) {
        return undefined;
    }

    event.target.listener = true;

    const section = toggleCommentSection(postId);
    const button = toggleCommentButton(postId);

    return [section, button];
}

// Function 18
async function refreshPosts(posts) {
    if (!posts) {
        return undefined;
    }

    const removeButtons = removeButtonListeners();
    const main = deleteChildElements(document.querySelector("main"));
    const fragment = await displayPosts(posts);
    const addButtons = addButtonListeners();

    return [removeButtons, main, fragment, addButtons];
}

// Function 19
async function selectMenuChangeEventHandler(event) {
    if (!event) {
        return undefined;
    }

    const selectMenu = document.querySelector("#selectMenu");
    selectMenu.disabled = true;

    const selectedValue = event.target?.value;
    const userId = Number(selectedValue) > 0 ? selectedValue : 1;

    const posts = await getUserPosts(userId);
    const refreshPostsArray = await refreshPosts(posts);

    selectMenu.disabled = false;

    return [userId, posts, refreshPostsArray];
}

// Function 20
async function initPage() {
    const users = await getUsers();
    const select = populateSelectMenu(users);

    return [users, select];
}

// Function 21
function initApp() {
    initPage();

    const selectMenu = document.querySelector("#selectMenu");
    selectMenu.addEventListener("change", selectMenuChangeEventHandler);
}

// Start the application
document.addEventListener("DOMContentLoaded", initApp);