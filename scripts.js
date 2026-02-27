const initialTodos = [
    { id: 1, task: "Mua bánh chưng", done: false },
    { id: 2, task: "Dọn nhà đón Tết", done: false }
];

function getTodos() {
    const data = localStorage.getItem("myTodos");
    if (data) return JSON.parse(data);

    localStorage.setItem("myTodos", JSON.stringify(initialTodos));
    return initialTodos;
}

function saveTodos(todos) {
    localStorage.setItem("myTodos", JSON.stringify(todos));
}

// ==========================
// RENDER
// ==========================

function renderTodos() {
    const list = document.getElementById("todo-list");
    const statsDiv = document.getElementById("stats");

    list.innerHTML = "";

    const todos = getTodos();

    // Nếu rỗng
    if (todos.length === 0) {
        list.innerHTML = "<p>Chưa có công việc nào...</p>";
    }

    todos.forEach(todo => {
        const li = document.createElement("li");

        const span = document.createElement("span");
        span.textContent = todo.task;
        span.classList.add("todo-text");

        if (todo.done) span.classList.add("completed");

        // TOGGLE
        span.addEventListener("click", () => {
            todo.done = !todo.done;
            saveTodos(todos);
            renderTodos();
        });

        // EDIT
        const editBtn = document.createElement("button");
        editBtn.textContent = "✏️";
        editBtn.addEventListener("click", () => enableEdit(li, span, todo, todos));

        // DELETE
        const deleteBtn = document.createElement("button");
        deleteBtn.textContent = "🗑️";
        deleteBtn.addEventListener("click", () => {
            if (!window.confirm("Bạn có chắc muốn xóa công việc này?")) return;

            const index = todos.findIndex(t => t.id === todo.id);
            if (index !== -1) {
                todos.splice(index, 1);
                saveTodos(todos);
                renderTodos();
            }
        });

        const group = document.createElement("div");
        group.appendChild(editBtn);
        group.appendChild(deleteBtn);

        li.appendChild(span);
        li.appendChild(group);
        list.appendChild(li);
    });

    updateStats(todos);
}

// ==========================
// EDIT
// ==========================

function enableEdit(li, span, todo, todos) {
    const input = document.createElement("input");
    input.type = "text";
    input.value = todo.task;

    li.replaceChild(input, span);
    input.focus();
    input.select();

    input.addEventListener("keydown", e => {
        if (e.key === "Enter") {
            const newValue = input.value.trim();
            if (newValue === "") {
                alert("Không được để trống!");
                return;
            }

            const index = todos.findIndex(t => t.id === todo.id);
            if (index !== -1) {
                todos[index].task = newValue;
                saveTodos(todos);
                renderTodos();
            }
        }

        if (e.key === "Escape") {
            renderTodos();
        }
    });
}

// ==========================
// ADD
// ==========================

document.getElementById("todo-form").addEventListener("submit", e => {
    e.preventDefault();

    const input = document.getElementById("todo-input");
    const value = input.value.trim();
    if (value === "") return;

    const todos = getTodos();

    todos.push({
        id: Date.now(),
        task: value,
        done: false
    });

    saveTodos(todos);
    renderTodos();
    input.value = "";
});

// ==========================
// CLEAR ALL
// ==========================

document.getElementById("clear-all").addEventListener("click", () => {
    if (!window.confirm("Bạn có chắc muốn xóa TOÀN BỘ danh sách? Hành động này không thể hoàn tác!"))
        return;

    const empty = [];
    saveTodos(empty);
    renderTodos();
});

// ==========================
// STATS
// ==========================

function updateStats(todos) {
    const statsDiv = document.getElementById("stats");

    const total = todos.length;
    const completed = todos.filter(t => t.done).length;
    const percent = total === 0 ? 0 : Math.round((completed / total) * 100);

    statsDiv.textContent =
        `Tổng công việc: ${total} | Đã hoàn thành: ${completed} (${percent}%)`;
}

document.addEventListener("DOMContentLoaded", renderTodos);