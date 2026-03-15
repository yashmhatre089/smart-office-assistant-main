let tasks = [];

function showSection(id) {
    document.querySelectorAll('.section').forEach(s => s.style.display = 'none');
    document.querySelectorAll('.nav-btn').forEach(b => b.classList.remove('active'));
    document.getElementById(id).style.display = 'block';
    event.currentTarget.classList.add('active');
    if(id === 'tasks') loadTasks();
}

async function runAI(feature) {
    const out = document.getElementById(`${feature}-out`);
    const dlBtn = document.getElementById(`dl-${feature}`);
    out.innerHTML = "SYSTEM ANALYZING... PLEASE STAND BY.";
    dlBtn.style.display = "none";
    
    const formData = new FormData();
    formData.append('feature', feature);
    formData.append('text', document.getElementById(`${feature === 'resume' ? 'resume' : feature}-text`).value);
    if(feature === 'resume') formData.append('jd', document.getElementById('jd-text').value);

    try {
        const res = await fetch('/api/process', { method: 'POST', body: formData });
        const result = await res.json();

        if(result.error) {
            out.innerHTML = `<span style="color:#ff4b2b">ERROR: ${result.error}</span><br><br><b>DEMO DATA:</b><br>${result.demo.replace(/\n/g, '<br>')}`;
        } else {
            out.innerHTML = result.data.replace(/\n/g, '<br>').replace(/#{1,3}/g, '');
            dlBtn.style.display = "inline-block";
        }
    } catch (e) {
        out.innerHTML = "CONNECTION FAILED.";
    }
}

function handleFileUpload(event) {
    const file = event.target.files[0];
    const reader = new FileReader();
    reader.onload = function(e) { document.getElementById('doc-text').value = e.target.result; };
    if (file) reader.readAsText(file);
}

function downloadReport(feature) {
    const content = document.getElementById(`${feature}-out`).innerText;
    const blob = new Blob([content], { type: 'text/plain' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `SmartOffice_${feature}_Report.txt`;
    a.click();
}

// TASK MANAGER
async function loadTasks() {
    const res = await fetch('/api/tasks');
    tasks = await res.json();
    renderTasks();
}

async function addTask() {
    const name = document.getElementById('t-name').value;
    const date = document.getElementById('t-date').value;
    if(!name) return;
    tasks.push({ task: name, deadline: date, status: 'pending' });
    await saveTasks();
    document.getElementById('t-name').value = '';
    renderTasks();
}

async function toggleTask(index) {
    tasks[index].status = tasks[index].status === 'done' ? 'pending' : 'done';
    await saveTasks();
    renderTasks();
}

async function deleteTask(index) {
    tasks.splice(index, 1);
    await saveTasks();
    renderTasks();
}

async function saveTasks() {
    await fetch('/api/tasks', { 
        method: 'POST', headers: {'Content-Type': 'application/json'},
        body: JSON.stringify(tasks)
    });
}

function renderTasks() {
    const list = document.getElementById('task-list');
    list.innerHTML = tasks.map((t, i) => `
        <div class="task-item">
            <input type="checkbox" ${t.status === 'done' ? 'checked' : ''} onchange="toggleTask(${i})">
            <span class="${t.status === 'done' ? 'completed' : ''}">${t.task} <small>[${t.deadline}]</small></span>
            <button style="margin-left:auto; background:none; border:none; color:#ff4b2b; cursor:pointer;" onclick="deleteTask(${i})">✕</button>
        </div>
    `).join('');
}