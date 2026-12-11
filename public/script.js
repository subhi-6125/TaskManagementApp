
const API_URL = "/api";

// REGISTER
const registerForm = document.getElementById("registerForm");

if (registerForm) {
    registerForm.addEventListener("submit", async (e) => {
        e.preventDefault();

        const name = document.getElementById("name").value;
        const email = document.getElementById("email").value;
        const password = document.getElementById("password").value;

        const message = document.getElementById("message");

        try {
            const response = await fetch(`${API_URL}/auth/register`, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({ name, email, password })
            });

            const data = await response.json();

            message.textContent = data.message;

            if (response.ok) {
                alert("Registration successful!");
                window.location.href = "login.html";
            }

        } catch (error) {
            message.textContent = "Something went wrong!";
        }
    });
}


// LOGIN
const loginForm = document.getElementById("loginForm");

if (loginForm) {
    loginForm.addEventListener("submit", async (e) => {
        e.preventDefault();

        const email = document.getElementById("email").value;
        const password = document.getElementById("password").value;

        const message = document.getElementById("message");

        try {
            const response = await fetch(`${API_URL}/auth/login`, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({ email, password })
            });

            const data = await response.json();

            message.textContent = data.message;

            if (response.ok) {
                localStorage.setItem("token", data.token);
                localStorage.setItem("userName", data.user.name);

                window.location.href = "dashboard.html";
            }

        } catch (error) {
            message.textContent = "Something went wrong!";
        }
    });
}


// DASHBOARD
const taskForm = document.getElementById("taskForm");

if (taskForm) {

    const token = localStorage.getItem("token");

    if (!token) {
        window.location.href = "login.html";
    }

    // PERSONALIZED WELCOME MESSAGE
    const welcomeMessage = document.getElementById("welcomeMessage");
    const userName = localStorage.getItem("userName");

    if (welcomeMessage && userName) {
        welcomeMessage.textContent = `Let's make progress, ${userName}!`;
    }

    const taskList = document.getElementById("taskList");
    const taskMessage = document.getElementById("taskMessage");

    const searchInput = document.getElementById("searchInput");
    const filterStatus = document.getElementById("filterStatus");
    const filterPriority = document.getElementById("filterPriority");
    const sortTasks = document.getElementById("sortTasks");

    let allTasks = [];


    // DISPLAY TASKS
    function displayTasks(tasks) {

        const searchText = searchInput.value.toLowerCase();
        const selectedStatus = filterStatus.value;
        const selectedPriority = filterPriority.value;

        const filteredTasks = tasks.filter(task => {

            const matchesSearch =
                task.title.toLowerCase().includes(searchText) ||
                (task.description || "").toLowerCase().includes(searchText);

            const matchesStatus =
                selectedStatus === "All" ||
                task.status === selectedStatus;

            const matchesPriority =
                selectedPriority === "All" ||
                (task.priority || "Medium") === selectedPriority;

            return matchesSearch && matchesStatus && matchesPriority;
        });


        // SORT TASKS
        const sortedTasks = [...filteredTasks];

        const sortValue = sortTasks.value;

        const priorityOrder = {
            High: 3,
            Medium: 2,
            Low: 1
        };

        if (sortValue === "due-asc") {

            sortedTasks.sort((a, b) => {

                if (!a.dueDate) return 1;
                if (!b.dueDate) return -1;

                return new Date(a.dueDate) - new Date(b.dueDate);
            });

        }

        else if (sortValue === "due-desc") {

            sortedTasks.sort((a, b) => {

                if (!a.dueDate) return 1;
                if (!b.dueDate) return -1;

                return new Date(b.dueDate) - new Date(a.dueDate);
            });

        }

        else if (sortValue === "priority-desc") {

            sortedTasks.sort((a, b) =>
                priorityOrder[b.priority || "Medium"] -
                priorityOrder[a.priority || "Medium"]
            );

        }

        else if (sortValue === "priority-asc") {

            sortedTasks.sort((a, b) =>
                priorityOrder[a.priority || "Medium"] -
                priorityOrder[b.priority || "Medium"]
            );

        }


        taskList.innerHTML = "";

        if (sortedTasks.length === 0) {

            const message = document.createElement("p");

            message.textContent =
                searchText ||
                selectedStatus !== "All" ||
                selectedPriority !== "All"
                    ? "No matching tasks found!"
                    : "No tasks available. Create your first task!";

            taskList.appendChild(message);
            return;
        }


        sortedTasks.forEach(task => {

            const card = document.createElement("div");
            card.className = "task-card";

            const title = document.createElement("h3");
            title.textContent = task.title;

            const description = document.createElement("p");
            description.textContent = task.description || "No description";


            // DUE DATE INDICATOR
            const dueDate = document.createElement("p");

            if (task.dueDate) {

                const dateOnly = new Date(task.dueDate)
                    .toISOString()
                    .split("T")[0];

                dueDate.textContent =
                    "Due: " + new Date(task.dueDate).toLocaleDateString();

                if (task.status !== "Completed") {

                    const today = new Date();

                    const todayDate =
                        today.getFullYear() + "-" +
                        String(today.getMonth() + 1).padStart(2, "0") + "-" +
                        String(today.getDate()).padStart(2, "0");

                    const dueIndicator = document.createElement("span");
                    dueIndicator.className = "due-indicator";

                    if (dateOnly < todayDate) {
                        dueIndicator.textContent = "Overdue";
                        dueIndicator.classList.add("overdue");

                    } else if (dateOnly === todayDate) {
                        dueIndicator.textContent = "Due Today";
                        dueIndicator.classList.add("due-today");

                    } else {
                        dueIndicator.textContent = "Upcoming";
                        dueIndicator.classList.add("upcoming");
                    }

                    dueDate.appendChild(document.createTextNode(" - "));
                    dueDate.appendChild(dueIndicator);
                }

            } else {
                dueDate.textContent = "No due date";
            }


            // PRIORITY
            const priority = document.createElement("p");
            priority.textContent = "Priority: " + (task.priority || "Medium");


            // STATUS
            const status = document.createElement("select");

            ["Pending", "In Progress", "Completed"].forEach(value => {

                const option = document.createElement("option");
                option.value = value;
                option.textContent = value;

                if (task.status === value) {
                    option.selected = true;
                }

                status.appendChild(option);
            });

            status.addEventListener("change", async () => {
                await updateTask(task, status.value);
            });


            // EDIT BUTTON
            const editButton = document.createElement("button");
            editButton.className = "edit-btn";
            editButton.textContent = "Edit Task";

            editButton.addEventListener("click", async () => {
                await editTask(task);
            });


            // DELETE BUTTON
            const deleteButton = document.createElement("button");
            deleteButton.className = "delete-btn";
            deleteButton.textContent = "Delete Task";

            deleteButton.addEventListener("click", async () => {
                await deleteTask(task._id);
            });


            card.appendChild(title);
            card.appendChild(description);
            card.appendChild(dueDate);
            card.appendChild(priority);
            card.appendChild(status);
            card.appendChild(editButton);
            card.appendChild(deleteButton);

            taskList.appendChild(card);
        });
    }


    // GET ALL TASKS
    async function loadTasks() {

        try {
            const response = await fetch(`${API_URL}/tasks`, {
                headers: {
                    "Authorization": `Bearer ${token}`
                }
            });

            if (response.status === 401) {
                localStorage.removeItem("token");
                localStorage.removeItem("userName");
                window.location.href = "login.html";
                return;
            }

            const tasks = await response.json();

            allTasks = tasks;


            // UPDATE DASHBOARD SUMMARY
            document.getElementById("totalTasks").textContent = tasks.length;

            document.getElementById("pendingTasks").textContent =
                tasks.filter(task => task.status === "Pending").length;

            document.getElementById("progressTasks").textContent =
                tasks.filter(task => task.status === "In Progress").length;

            document.getElementById("completedTasks").textContent =
                tasks.filter(task => task.status === "Completed").length;


            // COMPLETION PERCENTAGE
            const completedCount = tasks.filter(
                task => task.status === "Completed"
            ).length;

            const completionPercentage = tasks.length === 0
                ? 0
                : Math.round((completedCount / tasks.length) * 100);

            document.getElementById("completionRate").textContent =
                completionPercentage + "%";


            displayTasks(allTasks);

        } catch (error) {
            taskMessage.textContent = "Unable to load tasks.";
        }
    }


    // SEARCH TASKS
    searchInput.addEventListener("input", () => {
        displayTasks(allTasks);
    });


    // FILTER BY STATUS
    filterStatus.addEventListener("change", () => {
        displayTasks(allTasks);
    });


    // FILTER BY PRIORITY
    filterPriority.addEventListener("change", () => {
        displayTasks(allTasks);
    });


    // SORT TASKS
    sortTasks.addEventListener("change", () => {
        displayTasks(allTasks);
    });


    // CREATE TASK
    taskForm.addEventListener("submit", async (e) => {

        e.preventDefault();

        const title = document.getElementById("title").value;
        const description = document.getElementById("description").value;
        const dueDate = document.getElementById("dueDate").value;
        const priority = document.getElementById("priority").value;

        try {
            const response = await fetch(`${API_URL}/tasks`, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                    "Authorization": `Bearer ${token}`
                },
                body: JSON.stringify({
                    title,
                    description,
                    dueDate,
                    priority
                })
            });

            const data = await response.json();

            taskMessage.textContent = data.message;

            if (response.ok) {
                taskForm.reset();
                loadTasks();
            }

        } catch (error) {
            taskMessage.textContent = "Unable to create task.";
        }
    });


    // UPDATE TASK STATUS
    async function updateTask(task, newStatus) {

        try {
            const response = await fetch(`${API_URL}/tasks/${task._id}`, {
                method: "PUT",
                headers: {
                    "Content-Type": "application/json",
                    "Authorization": `Bearer ${token}`
                },
                body: JSON.stringify({
                    title: task.title,
                    description: task.description,
                    dueDate: task.dueDate,
                    status: newStatus,
                    priority: task.priority || "Medium"
                })
            });

            const data = await response.json();
            taskMessage.textContent = data.message;

            if (response.ok) {
                await loadTasks();
            }

        } catch (error) {
            taskMessage.textContent = "Unable to update task.";
        }
    }


    // EDIT TASK DETAILS
    async function editTask(task) {

        const newTitle = prompt("Enter new task title:", task.title);

        if (newTitle === null) return;

        if (newTitle.trim() === "") {
            alert("Task title cannot be empty.");
            return;
        }

        const newDescription = prompt(
            "Enter new description:",
            task.description || ""
        );

        if (newDescription === null) return;

        const currentDate = task.dueDate
            ? new Date(task.dueDate).toISOString().split("T")[0]
            : "";

        const newDueDate = prompt(
            "Enter new due date (YYYY-MM-DD):",
            currentDate
        );

        if (newDueDate === null) return;

        if (newDueDate !== "" && !/^\d{4}-\d{2}-\d{2}$/.test(newDueDate)) {
            alert("Please enter the date in YYYY-MM-DD format.");
            return;
        }

        const newPriority = prompt(
            "Enter priority (High, Medium, Low):",
            task.priority || "Medium"
        );

        if (newPriority === null) return;

        const priorityValue = newPriority.trim().toLowerCase();

        const priorityMap = {
            high: "High",
            medium: "Medium",
            low: "Low"
        };

        if (!priorityMap[priorityValue]) {
            alert("Please enter High, Medium or Low.");
            return;
        }

        try {
            const response = await fetch(`${API_URL}/tasks/${task._id}`, {
                method: "PUT",
                headers: {
                    "Content-Type": "application/json",
                    "Authorization": `Bearer ${token}`
                },
                body: JSON.stringify({
                    title: newTitle.trim(),
                    description: newDescription,
                    dueDate: newDueDate || null,
                    status: task.status,
                    priority: priorityMap[priorityValue]
                })
            });

            const data = await response.json();

            taskMessage.textContent = data.message;

            if (response.ok) {
                await loadTasks();
                alert("Task updated successfully!");
            } else {
                alert("Update failed: " + data.message);
            }

        } catch (error) {
            taskMessage.textContent = "Unable to edit task.";
        }
    }


    // DELETE TASK
    async function deleteTask(id) {

        const confirmDelete = confirm("Are you sure you want to delete this task?");

        if (!confirmDelete) {
            return;
        }

        try {
            const response = await fetch(`${API_URL}/tasks/${id}`, {
                method: "DELETE",
                headers: {
                    "Authorization": `Bearer ${token}`
                }
            });

            const data = await response.json();

            taskMessage.textContent = data.message;

            if (response.ok) {
                await loadTasks();
            }

        } catch (error) {
            taskMessage.textContent = "Unable to delete task.";
        }
    }


    // LOGOUT
    const logoutBtn = document.getElementById("logoutBtn");

    logoutBtn.addEventListener("click", () => {
        localStorage.removeItem("token");
        localStorage.removeItem("userName");
        window.location.href = "login.html";
    });


    // LOAD TASKS WHEN DASHBOARD OPENS
    loadTasks();
}
