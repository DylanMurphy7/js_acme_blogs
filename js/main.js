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

