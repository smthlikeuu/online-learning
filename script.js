let data = {
    html: 0,
    css: 0,
    js: 0,
    lessons: 0
};

function load() {
    let saved = localStorage.getItem("data");
    if (saved) data = JSON.parse(saved);

    updateUI();
}

function save() {
    localStorage.setItem("data", JSON.stringify(data));
}

function openPage(page, el) {
    document.querySelectorAll(".section").forEach(s => s.classList.remove("show"));
    document.getElementById(page).classList.add("show");

    document.querySelectorAll("nav a").forEach(a => a.classList.remove("active"));
    if (el) el.classList.add("active");
}

function startLesson(course) {
    openPage("lesson");
    document.getElementById("lessonText").innerText =
        "Вы изучаете курс: " + course.toUpperCase();
}

function completeLesson() {
    let current = document.getElementById("lessonText").innerText;

    if (current.includes("HTML")) data.html += 20;
    if (current.includes("CSS")) data.css += 20;
    if (current.includes("JS")) data.js += 20;

    data.lessons += 1;

    save();
    updateUI();

    alert("Урок завершён!");
}

function updateUI() {
    document.getElementById("p-html").innerText = data.html;
    document.getElementById("p-css").innerText = data.css;
    document.getElementById("p-js").innerText = data.js;

    document.getElementById("lessonsDone").innerText = data.lessons;

    let total = Math.round((data.html + data.css + data.js) / 3);
    document.getElementById("totalProgress").innerText = total + "%";

    let level = "Новичок";
    if (total > 40) level = "Средний";
    if (total > 70) level = "Продвинутый";

    document.getElementById("level").innerText = level;
    document.getElementById("level2").innerText = level;
}

function saveName() {
    let name = document.getElementById("nameInput").value;
    localStorage.setItem("name", name);
    document.getElementById("name").innerText = name;
}

window.onload = () => {
    load();

    let name = localStorage.getItem("name");
    if (name) document.getElementById("name").innerText = name;
};