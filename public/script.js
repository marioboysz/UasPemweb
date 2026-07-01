const API = "/api/tasks";

const overlay = document.getElementById("modalOverlay");
const form = document.getElementById("taskForm");
const modalTitle = document.getElementById("modalTitle");

const fields = {
  id: document.getElementById("taskId"),
  title: document.getElementById("title"),
  description: document.getElementById("description"),
  assignee: document.getElementById("assignee"),
  status: document.getElementById("status"),
  deadline: document.getElementById("deadline"),
};

document.getElementById("btnNewTask").addEventListener("click", () => openModal());
document.getElementById("btnCancel").addEventListener("click", closeModal);
overlay.addEventListener("click", (e) => { if (e.target === overlay) closeModal(); });

function openModal(task = null) {
  form.reset();
  if (task) {
    modalTitle.textContent = "Edit Tugas";
    fields.id.value = task.id;
    fields.title.value = task.title;
    fields.description.value = task.description;
    fields.assignee.value = task.assignee;
    fields.status.value = task.status;
    fields.deadline.value = task.deadline || "";
  } else {
    modalTitle.textContent = "Tugas Baru";
    fields.id.value = "";
  }
  overlay.classList.add("open");
}

function closeModal() {
  overlay.classList.remove("open");
}

// ---------- READ ----------
async function loadTasks() {
  const res = await fetch(API);
  const tasks = await res.json();
  renderBoard(tasks);
}

function renderBoard(tasks) {
  const columns = { todo: [], progress: [], done: [] };
  tasks.forEach((t) => columns[t.status]?.push(t));

  Object.keys(columns).forEach((status) => {
    const list = document.getElementById(`list-${status}`);
    const countEl = document.getElementById(`count-${status}`);
    list.innerHTML = "";
    countEl.textContent = columns[status].length;

    if (columns[status].length === 0) {
      list.innerHTML = `<div class="empty-hint">Belum ada tugas</div>`;
      return;
    }

    columns[status].forEach((task) => {
      list.appendChild(renderCard(task));
    });
  });
}

function renderCard(task) {
  const el = document.createElement("div");
  el.className = "task-card";
  el.innerHTML = `
    <h3>${escapeHtml(task.title)}</h3>
    <p>${escapeHtml(task.description || "")}</p>
    <div class="task-meta">
      <span>👤 ${escapeHtml(task.assignee || "-")}</span>
      <span>${task.deadline ? "📅 " + task.deadline : ""}</span>
    </div>
    <div class="task-actions">
      <button class="edit">Edit</button>
      <button class="delete">Hapus</button>
    </div>
  `;
  el.querySelector(".edit").addEventListener("click", () => openModal(task));
  el.querySelector(".delete").addEventListener("click", () => deleteTask(task.id));
  return el;
}

function escapeHtml(str) {
  const div = document.createElement("div");
  div.textContent = str;
  return div.innerHTML;
}

// ---------- CREATE / UPDATE ----------
form.addEventListener("submit", async (e) => {
  e.preventDefault();

  const payload = {
    title: fields.title.value.trim(),
    description: fields.description.value.trim(),
    assignee: fields.assignee.value.trim(),
    status: fields.status.value,
    deadline: fields.deadline.value,
  };

  const id = fields.id.value;

  if (id) {
    await fetch(`${API}/${id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });
  } else {
    await fetch(API, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });
  }

  closeModal();
  loadTasks();
});

// ---------- DELETE ----------
async function deleteTask(id) {
  if (!confirm("Yakin ingin menghapus tugas ini?")) return;
  await fetch(`${API}/${id}`, { method: "DELETE" });
  loadTasks();
}

loadTasks();
