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
    const section = document.querySelector(`section[data-post-id="${postId}"]`);

    if (section) {
        section.classList.toggle("hide");
    }

    return section;
}

// Function 4
function toggleCommentButton(postId) {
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

