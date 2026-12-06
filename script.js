
const projects = [
    {
        name: "Frontend Theory DBMS",
        type: "Development",
        desc: "A frontend project related to Database Management System theory.",
        tags: ["Frontend", "DBMS"],
        github: "https://github.com/Alishbashoukat/FrontendTheorydbms"
    },
    {
        name: "FemHack",
        type: "Development",
        desc: "A web development project created for FemHack.",
        tags: ["Web Development"],
        github: "https://github.com/Alishbashoukat/FemHack"
    },
    {
        name: "Task Management System",
        type: "Development",
        desc: "A project focused on organizing and managing tasks.",
        tags: ["Task Management"],
        github: "https://github.com/Alishbashoukat/Task-Managment-System"
    },
    {
        name: "To-Do List",
        type: "Development",
        desc: "A simple project for managing and keeping track of tasks.",
        tags: ["Productivity"],
        github: "https://github.com/Alishbashoukat/Todo-list"
    }
];

const grid = document.getElementById("grid");

grid.innerHTML = projects.map(project => `
    <article class="project">
        <span class="tag">${project.type}</span>
        <h3>${project.name}</h3>
        <p>${project.desc}</p>

        <div class="tags">
            ${project.tags.map(tag =>
                `<span class="tag">${tag}</span>`
            ).join("")}
        </div>

        <a class="project-link"
           href="${project.github}"
           target="_blank"
           rel="noopener noreferrer">
           View on GitHub ↗
        </a>
    </article>
`).join("");

const viewAllButton = document.createElement("a");
viewAllButton.href = "https://github.com/Alishbashoukat?tab=repositories";
viewAllButton.textContent = "View All GitHub Projects ↗";
viewAllButton.className = "github-all-button";
viewAllButton.target = "_blank";
viewAllButton.rel = "noopener noreferrer";

grid.insertAdjacentElement("afterend", viewAllButton);

const words = [
    "Digital Marketer",
    "Full Stack Developer",
    "Creative Problem Solver"
];

const typeEl = document.getElementById("type");

let wordIndex = 0;
let letterIndex = 0;
let deleting = false;

function typeWords() {
    const word = words[wordIndex];

    typeEl.textContent = word.slice(0, letterIndex);

    if (!deleting && letterIndex < word.length) {
        letterIndex++;
        setTimeout(typeWords, 90);
    }
    else if (!deleting) {
        deleting = true;
        setTimeout(typeWords, 1300);
    }
    else if (letterIndex > 0) {
        letterIndex--;
        setTimeout(typeWords, 45);
    }
    else {
        deleting = false;
        wordIndex = (wordIndex + 1) % words.length;
        setTimeout(typeWords, 250);
    }
}

typeWords();

document.getElementById("cvBtn").addEventListener("click", () => {
    const link = document.createElement("a");
    link.href = "cv.pdf";
    link.download = "Alishba-Shoukat-CV.pdf";
    link.click();
});

const canvas = document.getElementById("rain");
const ctx = canvas.getContext("2d");

let drops = [];

function resizeRain() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    drops = Array.from(
        { length: Math.floor(canvas.width / 22) },
        () => Math.random() * canvas.height
    );
}

function drawRain() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    ctx.fillStyle = "rgba(100,230,160,.5)";
    ctx.font = "12px monospace";

    drops.forEach((y, i) => {
        ctx.fillText(
            Math.random() > 0.5 ? "0" : "1",
            i * 22,
            y
        );

        drops[i] = y > canvas.height ? 0 : y + 3;
    });

    requestAnimationFrame(drawRain);
}

window.addEventListener("resize", resizeRain);

resizeRain();
drawRain();

document.querySelectorAll("[data-n]").forEach(el => {
    const target = Number(el.dataset.n);
    let count = 0;

    const step = Math.max(1, Math.ceil(target / 35));

    const timer = setInterval(() => {
        count = Math.min(target, count + step);
        el.textContent = count;

        if (count >= target) {
            clearInterval(timer);
        }
    }, 35);
});
