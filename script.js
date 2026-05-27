function openFeatures() {
    var allElems = document.querySelectorAll(".elem");
    var fullElemPage = document.querySelectorAll(".fullElem");
    var fullElemPagebackbtn = document.querySelectorAll(".fullElem .back");

    allElems.forEach(function (elem) {
        elem.addEventListener("click", function () {
            document.querySelector(".allElems").style.display = "none";
            fullElemPage[elem.id].style.display = "block";
        });
    });

    fullElemPagebackbtn.forEach(function (back) {
        back.addEventListener("click", function () {
            fullElemPage[back.id].style.display = "none";
            document.querySelector(".allElems").style.display = "flex";
        });
    });
}
openFeatures();

function todoList() {
    var currentTask = [];

    if (localStorage.getItem("currentTask")) {
        currentTask = JSON.parse(localStorage.getItem("currentTask"));
    } else {
        console.log("Task list is empty");
    }

    function renderTask() {
        var allTask = document.querySelector(".allTask");

        var sum = "";

        currentTask.forEach(function (elem, idx) {
            sum =
                sum +
                `<div class="task">
    <h5>${elem.task} ${elem.imp ? `<span class="important" data-details="${elem.details}">IMP</span>` : ""}</h5>

    <button id=${idx}>Mark as Completed</button>
    </div>`;
        });

        allTask.innerHTML = sum;

        document.querySelectorAll(".important").forEach(function (tag) {
            tag.addEventListener("click", function (e) {
                // remove old popup first
                let oldPopup = document.querySelector(".detail-popup");

                if (oldPopup) {
                    oldPopup.remove();
                }

                // create popup
                let popup = document.createElement("div");

                popup.classList.add("detail-popup");

                popup.textContent = tag.dataset.details;

                // append inside task
                tag.parentElement.parentElement.appendChild(popup);

                // position popup
                popup.style.top = tag.offsetTop + 30 + "px";

                popup.style.left = tag.offsetLeft + "px";

                // AUTO CLOSE after 8 sec
                setTimeout(function () {
                    popup.remove();
                }, 8000);

                // OUTSIDE CLICK CLOSE
                document.addEventListener("click", function outsideClick(event) {
                    if (!popup.contains(event.target) && !tag.contains(event.target)) {
                        popup.remove();

                        document.removeEventListener("click", outsideClick);
                    }
                });

                e.stopPropagation();
            });
        });

        localStorage.setItem("currentTask", JSON.stringify(currentTask));

        document.querySelectorAll(".task button").forEach(function (btn) {
            btn.addEventListener("click", function () {
                currentTask.splice(btn.id, 1);
                renderTask();
            });
        });
    }

    renderTask();

    let form = document.querySelector(".addTask form");
    let taskInput = document.querySelector(".addTask form #task-input");
    let taskDetailsInput = document.querySelector(".addTask form textarea");
    let taskCheckbox = document.querySelector(".addTask form #check");

    form.addEventListener("submit", function (e) {
        e.preventDefault();

        currentTask.push({
            task: taskInput.value,
            details: taskDetailsInput.value,
            imp: taskCheckbox.checked,
        });

        renderTask();

        taskCheckbox.checked = false;
        taskInput.value = "";
        taskDetailsInput.value = "";
    });
}
todoList();
