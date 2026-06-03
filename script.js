let tasksData = {};
const todo = document.querySelector("#todo");
const progress = document.querySelector("#progress");
const done = document.querySelector("#done");
const columns = [todo, progress, done];

let dragElement = null;

function addTask(title, desc, column) {
  const div = document.createElement("div");
  div.classList.add("task");
  div.setAttribute("draggable", "true");
  div.innerHTML = `
    <h2>${title}</h2>
    <p>${desc}</p>
    <button>Delete</button>
    `
  column.appendChild(div);

  div.addEventListener("drag", (e) => {
    dragElement = div;
  });

    const delBtn = div.querySelector("button");
    delBtn.addEventListener("click", () => {
        div.remove();
        updateTaskCount();
    });


  return div;
}

function updateTaskCount() {
    columns.forEach((col) => {
      const tasks = col.querySelectorAll(".task");
      const count = col.querySelector(".right");

      tasksData[col.id] = Array.from(tasks).map((t) => {
        return {
          title: t.querySelector("h2").innerText,
          desc: t.querySelector("p").innerText,
        };
      });

      localStorage.setItem("tasks", JSON.stringify(tasksData));
      count.innerText = tasks.length;
    });
}

if (localStorage.getItem("tasks")) {

  const data = JSON.parse(localStorage.getItem("tasks"));

  for (const col in data) {
    const column = document.querySelector(`#${col}`);
    data[col].forEach((task) => {
      addTask(task.title, task.desc, column);
    });
  }

  updateTaskCount();

}

const tasks = document.querySelectorAll(".task");
tasks.forEach((task) => {
  task.addEventListener("drag", (e) => {
    // console.log("dragginge",e)
    dragElement = task;
  });
});

function addDragEventsOnClolmn(column) {
  column.addEventListener("dragenter", (e) => {
    e.preventDefault();
    column.classList.add("hover-over");
  });
  column.addEventListener("dragleave", (e) => {
    e.preventDefault();
    column.classList.remove("hover-over");
  });
  // browser ko batany k liye, k element ko drop karna ha
  column.addEventListener("dragover", (e) => {
    e.preventDefault();
  });

  column.addEventListener("drop", (e) => {
    e.preventDefault();

    column.appendChild(dragElement);
    column.classList.remove("hover-over");

    updateTaskCount();
    
  });


}
addDragEventsOnClolmn(todo);
addDragEventsOnClolmn(progress);
addDragEventsOnClolmn(done);

// MODAL RELATED LOGIC
const toggleModal = document.querySelector("#toggle-modal");
const modal = document.querySelector(".modal");
const bg = document.querySelector(".bg");
const addNewTask = document.querySelector("#add-new-task");

toggleModal.addEventListener("click", () => {
  modal.classList.toggle("active");
});
bg.addEventListener("click", () => {
  modal.classList.remove("active");
});

addNewTask.addEventListener("click", () => {

  const input = document.querySelector("input").value;
  const textarea = document.querySelector("textarea").value;

  addTask(input, textarea , todo);
  updateTaskCount();
  modal.classList.remove("active");

  document.querySelector("input").value = "";
  document.querySelector("textarea").value = "";

});
// MODAL RELATED LOGIC

