// Timer logic
let timeLeft = 25 * 60;
let timerId = null;

const display = document.getElementById('timer-display');

function updateDisplay() {
    let mins = Math.floor(timeLeft / 60);
    let secs = timeLeft % 60;
    display.textContent = `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
}

document.getElementById('start-btn').addEventListener('click', () => {
    if (timerId) return;
    timerId = setInterval(() => {
        timeLeft--;
        updateDisplay();
        if (timeLeft <= 0) {
            clearInterval(timerId);
            alert("Session complete!");
        }
    }, 1000);
});

document.getElementById('pause-btn').addEventListener('click', () => {
    clearInterval(timerId);
    timerId = null;
});

document.getElementById('reset-btn').addEventListener('click', () => {
    clearInterval(timerId);
    timerId = null;
    timeLeft = 25 * 60;
    updateDisplay();
});

// Task logic
const taskInput = document.getElementById('task-input');
const taskList = document.getElementById('task-list');
const progressBar = document.getElementById('progress-bar');
const progressText = document.getElementById('progress-text');

let totalTasksCreated = 0;
let tasksCompleted = 0;

function updateProgressBar() {
    let percentage = 0;

    if (totalTasksCreated > 0) {
        percentage = Math.round((tasksCompleted / totalTasksCreated) * 100);
    }

    progressBar.style.width = percentage + "%";

    progressText.innerText = `${percentage}% Completed (${tasksCompleted}/${totalTasksCreated})`;

    if (percentage === 100 && totalTasksCreated > 0) {
        progressBar.style.background = "#39FF14";
    } else {
        progressBar.style.background = "#00F2FF";
    }
}

document.getElementById('add-task-btn').addEventListener('click', () => {
    const taskValue = taskInput.value.trim();

    if (taskValue === "") return;


    totalTasksCreated++;

    const li = document.createElement('li');
    li.innerHTML = `
        <span>${taskValue}</span>
        <button class="done-btn">Done</button>
    `;


    li.querySelector('.done-btn').addEventListener('click', function () {
        tasksCompleted++;
        this.parentElement.remove();
        updateProgressBar();
    });

    taskList.appendChild(li);
    taskInput.value = "";
    updateProgressBar();
});

updateProgressBar();

// Quote logic
const motivationBackup = [
    { q: "Code is like humor. When you have to explain it, it’s bad.", a: "Cory House" },
    { q: "Fix the cause, not the symptom.", a: "Steve Maguire" },
    { q: "Simplicity is the soul of efficiency.", a: "Austin Freeman" },
    { q: "Don't stop when you're tired. Stop when you're done.", a: "Unknown" },
    { q: "First, solve the problem. Then, write the code.", a: "John Johnson" },
    { q: "Focus is a matter of deciding what things you're not going to do.", a: "John Carmack" },
    { q: "The only way to do great work is to love what you do.", a: "Steve Jobs" },
    { q: "The secret of getting ahead is getting started.", a: "Mark Twain" },
    { q: "Focus is a matter of deciding what things you're not going to do.", a: "John Carmack" },
    { q: "Your mind is for having ideas, not holding them.", a: "David Allen" },
    { q: "Persistence is very important. You should not give up unless you are forced to give up.", a: "Elon Musk" },
    { q: "It always seems impossible until it's done.", a: "Nelson Mandela" },
    { q: "Don't comment bad code—rewrite it.", a: "Brian Kernighan" },
    { q: "Quality is a product of a thousand small decisions.", a: "Anonymous" },
    { q: "Simplicity is the ultimate sophistication.", a: "Leonardo da Vinci" },
    { q: "Done is better than perfect.", a: "Sheryl Sandberg" },
    { q: "Move fast and break things", a: "Mark Zuckerberg" },
    { q: "Code never lies, comments sometimes do.", a: "Ron Jeffries" },
    { q: "Hi! You have found a secret egg!", a: "Giorgi Mtsituri" }
];

async function getQuote() {
    const text = document.getElementById('quote-text');
    const author = document.getElementById('quote-author');

    text.innerText = "Scanning for inspiration...";

    const randomIndex = Math.floor(Math.random() * motivationBackup.length);
    const backup = motivationBackup[randomIndex];

    text.innerText = `"${backup.q}"`;
    author.innerText = `- ${backup.a}`;
    console.log("Using backup quote due to API error.");
}

// Sound logic
const sounds = {
    rain: new Audio('rain.mp3'),
    cafe: new Audio('cafe.mp3'),
    waves: new Audio('waves.mp3'),
    fire: new Audio('fire.mp3')
};

function toggleSound(type) {
    const audio = sounds[type];
    audio.loop = true;
    if (audio.paused) {
        audio.play();
        event.target.classList.add('sound-active');
    } else {
        audio.pause();
        event.target.classList.remove('sound-active');
    }
}
document.getElementById('quote-btn').addEventListener('click', getQuote);
// 1. Timer Logic with Modes
let timeLeft = 25 * 60;
let timerId = null;
const display = document.getElementById('timer-display');

function updateDisplay() {
    let mins = Math.floor(timeLeft / 60);
    let secs = timeLeft % 60;
    display.textContent = `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
}

function setTimer(minutes) {
    clearInterval(timerId);
    timerId = null;
    timeLeft = minutes * 60;
    updateDisplay();
}

// 2. Task Logic with LocalStorage
const taskInput = document.getElementById('task-input');
const taskList = document.getElementById('task-list');
let tasks = JSON.parse(localStorage.getItem('focusFlow_tasks')) || [];

function saveAndRender() {
    localStorage.setItem('focusFlow_tasks', JSON.stringify(tasks));
    renderTasks();
}

function renderTasks() {
    taskList.innerHTML = "";
    tasks.forEach((task, index) => {
        const li = document.createElement('li');
        li.innerHTML = `
            <span>${task.text}</span>
            <button onclick="removeTask(${index})">Done</button>
        `;
        taskList.appendChild(li);
    });
    updateProgressBar();
}

document.getElementById('add-task-btn').addEventListener('click', () => {
    const text = taskInput.value.trim();
    if (text) {
        tasks.push({ text: text });
        taskInput.value = "";
        saveAndRender();
    }
});

// Add Task with "Enter" Key
taskInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') document.getElementById('add-task-btn').click();
});

function removeTask(index) {
    tasks.splice(index, 1); // Removes 1 item at that index
    saveAndRender();
}

// 3. Sound Logic with Volume
const sounds = {
    rain: new Audio('rain.mp3'),
    cafe: new Audio('cafe.mp3'),
    waves: new Audio('waves.mp3'),
    fire: new Audio('fire.mp3')
};

function toggleSound(type) {
    const audio = sounds[type];
    audio.loop = true;
    audio.paused ? audio.play() : audio.pause();
    event.target.classList.toggle('sound-active');
}

function changeVolume(type, volume) {
    sounds[type].volume = volume;
}

// Initial Load
renderTasks();
updateDisplay();