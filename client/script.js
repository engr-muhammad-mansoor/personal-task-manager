$(document).ready(function () {
    window.addEventListener('storage', function (event) {
        if (event.key === 'token' && event.newValue === null) {
            window.location.href = '/'; // Redirect to login page
        }
    });

    let tasks = []; // Hold task data
    let token = localStorage.getItem('token'); // Retrieve the token

    // Fetch and render tasks
    function renderTasks() {
        $.ajax({
            url: "/api/tasks", // Replace with your actual API endpoint
            method: "GET", headers: {
                "Authorization": `Bearer ${token}`
            }, success: function (data) {
                tasks = data.tasks;
                filterAndSortTasks();
                // Update dashboard stats
                $("#totalTasks").text(data.pagination.totalTasks);
                $("#completedTasks").text(data.tasks.filter(task => task.completed).length);
                $("#pendingTasks").text(data.tasks.filter(task => !task.completed).length);
            }, error: function (err) {
                console.error("Error fetching tasks: ", err);
            }
        });
    }

    // Filter and sort tasks
    function filterAndSortTasks() {
        let filterStatus = $("#filterStatus").val();
        let sortBy = $("#sortTasks").val();
        let sortOrder = $("#sortOrder").val();

        // Filter tasks by status
        let filteredTasks = tasks.filter(task => {
            if (filterStatus === "completed") return task.completed;
            if (filterStatus === "pending") return !task.completed;
            return true; // "all" or default
        });

        // Sort tasks
        filteredTasks.sort((a, b) => {
            if (sortBy === "priority") {
                const priorityOrder = {low: 1, medium: 2, high: 3};
                return (priorityOrder[a.priority] - priorityOrder[b.priority]) * (sortOrder === "asc" ? 1 : -1);
            }
            return (new Date(a[sortBy]) - new Date(b[sortBy])) * (sortOrder === "asc" ? 1 : -1);
        });

        // Render filtered and sorted tasks
        renderTaskList(filteredTasks);
    }

    // Render task list
    function renderTaskList(taskListData) {
        let taskList = $("#taskList");
        taskList.empty();

        taskListData.forEach(task => {
            let dueDateFormatted = task.due_date ? new Intl.DateTimeFormat('en-US', {
                day: 'numeric', month: 'short', year: 'numeric', hour: 'numeric', minute: 'numeric', hour12: true,
            }).format(new Date(task.due_date)) : "N/A";

            let completedOnFormatted = task.completed_on ? new Intl.DateTimeFormat('en-US', {
                day: 'numeric', month: 'short', year: 'numeric', hour: 'numeric', minute: 'numeric', hour12: true,
            }).format(new Date(task.completed_on)) : "";

            let taskRow = `
                <tr data-id="${task.id}">
                    <td>${task.task}</td>
                    <td>${task.priority}</td>
                    <td>${dueDateFormatted}</td>
                    <td>${task.completed ? completedOnFormatted : ""}</td>
                    <td>${task.completed ? 'Completed' : 'Pending'}</td>
                    <td>
                        ${!task.completed ? '<button class="btn btn-info edit-btn">Edit</button>' : ''}
                        <button class="btn btn-danger delete-btn">Delete</button>
                        ${!task.completed ? '<button class="btn btn-success complete-btn">Complete</button>' : ''}
                    </td>
                </tr>
            `;
            taskList.append(taskRow);
        });
    }

    // Clear form after task submission
    function clearForm() {
        $("#taskForm")[0].reset();
        $("#taskId").val('');
    }

    // Create Task button click
    $("#createTaskBtn").on("click", function () {
        clearForm(); // Ensure the form is always reset for new tasks
        $("#taskModalLabel").text("Add Task");
        $("#taskModal").modal("show");
    });

    // Add/Edit Task form submission
    $("#taskForm").on("submit", function (e) {
        e.preventDefault();
        let formData = {
            task: $("#task").val(), priority: $("#priority").val(), due_date: $("#due_date").val()
        };

        let taskId = $("#taskId").val();
        let url = taskId ? `/api/tasks/${taskId}` : "/api/tasks";
        let method = taskId ? "PUT" : "POST";

        $.ajax({
            url: url, method: method, contentType: "application/json", data: JSON.stringify(formData), headers: {
                "Authorization": `Bearer ${token}`
            }, success: function () {
                $("#taskModal").modal("hide");
                clearForm(); // Clear the form after save
                renderTasks();
            }, error: function (err) {
                console.error("Error saving task: ", err);
            }
        });
    });

    // Show edit form with pre-filled values
    function showEditForm(task) {
        $("#taskId").val(task.id);
        $("#task").val(task.task);
        $("#priority").val(task.priority);
        if (task.due_date) {
            const utcDate = new Date(task.due_date); // Parses as UTC
            const localDate = new Date(utcDate.getTime() - utcDate.getTimezoneOffset() * 60000);
            const localDateString = localDate.toISOString().slice(0, 16); // Format as "YYYY-MM-DDTHH:MM"
            $("#due_date").val(localDateString);
        } else {
            $("#due_date").val('');
        }

        $("#taskModalLabel").text("Edit Task");
        $("#taskModal").modal("show");
    }

    // Apply filters and sorting on change
    $("#filterStatus, #sortTasks, #sortOrder").on("change", filterAndSortTasks);
    // Edit task button click
    $(document).on("click", ".edit-btn", function () {
        let taskId = $(this).closest("tr").data("id");
        let task = tasks.find(t => t.id === taskId);
        showEditForm(task);
    });

    // Delete task button click
    $(document).on("click", ".delete-btn", function () {
        let taskId = $(this).closest("tr").data("id");

        if (confirm("Are you sure you want to delete this task?")) {
            $.ajax({
                url: `/api/tasks/${taskId}`, // Corrected to match the server route
                method: "DELETE", headers: {
                    "Authorization": `Bearer ${token}`  // Include the token in the Authorization header
                }, success: function () {
                    renderTasks(); // Re-render tasks after deletion
                }, error: function (err) {
                    console.error("Error deleting task: ", err);
                }
            });
        }
    });

    // Mark task as completed button click
    $(document).on("click", ".complete-btn", function () {
        let taskId = $(this).closest("tr").data("id");

        $.ajax({
            url: `/api/tasks/${taskId}/complete`,  // Assuming your endpoint marks the task as completed
            method: "PATCH",  // Typically PATCH for partial updates like marking as complete
            headers: {
                "Authorization": `Bearer ${token}`  // Include the token in the Authorization header
            }, success: function () {
                renderTasks(); // Re-render tasks after completion
            }, error: function (err) {
                console.error("Error completing task: ", err);
            }
        });
    });

    // Logout button click
    $("#logoutBtn").on("click", function () {
        localStorage.removeItem('token');  // Clear token from localStorage
        window.location.href = "/";  // Redirect to logout route
    });
    // Initial load
    renderTasks();
});
