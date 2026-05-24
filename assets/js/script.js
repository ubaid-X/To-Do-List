// taking reference of elements
let addTask_btn = document.querySelector(".form-btn");
let inputField = document.querySelector(".myInput");
let taskSection = document.querySelector(".To-Do-List-items");

// to get the data from local storage so the data will not go after refresh
let getLocalToDoList = () => {
    return JSON.parse(localStorage.getItem("ToDoList"));
};

// all task stores in this array
let localToDoList = getLocalToDoList() || [];

// setting the data to local storage
let addToDoListLocalStorage = (localToDoList) => {
    return localStorage.setItem("ToDoList", JSON.stringify(localToDoList));
};

// add dynamically data to web page while refresh.
let addDynamicallyToDoList = (currEle) => {
    // creating div and list, button
    let divELement = document.createElement("div");
    let listElement = document.createElement("li");
    let btnElement = document.createElement("button");

    // giving class to them
    divELement.classList.add("divEle");
    listElement.classList.add("listElement");
    btnElement.classList.add("deleteBtn");
    // divElement.innerHTML = `<li> ${task} </li> <button class="deleteBtn"> Delete </button>`;

    // now appending it
    divELement.append(listElement);
    listElement.innerText = currEle;
    divELement.append(btnElement);
    btnElement.textContent = "Delete";
    taskSection.append(divELement);
};

// when someone click on AddTask so how it will adding
let addToDOListHandler = (e) => {
    e.preventDefault;
    const task = inputField.value.trim();
    if (task !== "" && !localToDoList.includes(task)) {
        localToDoList.push(task);
        localToDoList = [...new Set(localToDoList)];
        // localStorage.setItem("ToDoList", JSON.stringify(localToDoList));
        addToDoListLocalStorage(localToDoList);
        // console.log(localToDoList);

        addDynamicallyToDoList(task);

        inputField.value = "";
    }
};

// to show all element on webpage
const showToDoList = () => {
    localToDoList.forEach((currEle) => {
        console.log(currEle);
        addDynamicallyToDoList(currEle);
    });
};

// removing task on clicking delete button
const removeTask = (e) => {
    e.preventDefault;
    let toDoListContent = e.target.previousElementSibling.textContent;
    let parentElem = e.target.parentElement;
    localToDoList = localToDoList.filter((currEle) => {
        return currEle !== toDoListContent.toLowerCase();
    });

    addToDoListLocalStorage(localToDoList);
    parentElem.remove();
};

// calling functions

showToDoList();

taskSection.addEventListener("click", (e) => {
    e.target.preventDefault;
    console.log(e.target);
    if (e.target.classList.contains("deleteBtn")) {
        removeTask(e);
    }
});

addTask_btn.addEventListener("click", addToDOListHandler);