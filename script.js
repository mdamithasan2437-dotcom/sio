
const loadingIcon = document.getElementById("loadingIcon");
const story = document.getElementById("story");
const percent = document.getElementById("percent");

const heading = document.getElementById("heading");
const message = document.getElementById("message");
const chapter = document.getElementById("chapter");
const messageIcon = document.getElementById("messageIcon");

const actionArea = document.getElementById("actionArea");
const typing = document.getElementById("typing");
const progressFill = document.getElementById("progressFill");
const flash = document.getElementById("flash");

// Friend's name
const friendName = "Nafiza";

// Story scenes
const scenes = [
    {
        chapter: "CHAPTER 01 / UNKNOWN VISITOR",
        icon: "⚠",
        title: "WARNING!",
        text: "Ekjon dangerous pagol ei website-e dhukse...",
        button: "WHAT? CONTINUE →"
    },
    {
        chapter: "CHAPTER 02 / SECRET FILE",
        icon: "🔒",
        title: "SECRET FILE FOUND",
        text: `Tor name-e ekta secret jinish paoa geche, ${friendName}...`,
        button: "OPEN SECRET FILE 🔓"
    },
    {
        chapter: "CHAPTER 03 / HIDDEN TRUTH",
        icon: "👁",
        title: "SOMETHING IS WRONG...",
        text: "Ei file-e emon ekta information ache ja tui nijeo janos na 😂😂...",
        button: "REVEAL THE TRUTH →"
    },
    {
        chapter: "CHAPTER 04 / UNEXPECTED TWIST",
        icon: "💀",
        title: "WAIT A MINUTE!",
        text: "Oops... ei file ta tor jonno chilo na! Amra bhul manush select kore felsi. 💀",
        button: "WHAT HAPPENS NEXT? →"
    },
    {
        chapter: "FINAL CHAPTER / SYSTEM MESSAGE",
        icon: "😂",
        title: "GOT YOU!",
        text: `Hahaha! Eto serious hoye geli keno re ${friendName}? 😂 Eita shob tor jonno banano ekta special website!`,
        button: "MEW GWK GWK ↻"
    }
];

let currentScene = 0;
let typingTimer;
let loadingTimer;

// Loading animation
function startLoading() {
    let load = 0;
    percent.textContent = "0%";

    clearInterval(loadingTimer);

    loadingTimer = setInterval(() => {
        load += Math.floor(Math.random() * 8) + 3;

        if (load >= 100) {
            load = 100;
            clearInterval(loadingTimer);

            percent.textContent = "100%";

            setTimeout(() => {
                loadingIcon.classList.add("hidden");
                story.classList.remove("hidden");
                showScene(0);
            }, 700);
        } else {
            percent.textContent = load + "%";
        }
    }, 130);
}

// Typewriter effect
function typeText(text) {
    clearInterval(typingTimer);

    message.textContent = "";
    typing.classList.remove("hidden");
    actionArea.innerHTML = "";

    let index = 0;

    typingTimer = setInterval(() => {
        if (index < text.length) {
            message.textContent += text.charAt(index);
            index++;
        } else {
            clearInterval(typingTimer);
            typing.classList.add("hidden");
            showButton();
        }
    }, 38);
}

// Display scene
function showScene(index) {
    currentScene = index;

    const scene = scenes[index];

    story.classList.remove("glitch");
    void story.offsetWidth;
    story.classList.add("glitch");

    flash.classList.remove("active");
    void flash.offsetWidth;
    flash.classList.add("active");

    chapter.textContent = scene.chapter;
    messageIcon.textContent = scene.icon;
    heading.textContent = scene.title;

    progressFill.style.width =
        ((index + 1) / scenes.length * 100) + "%";

    typeText(scene.text);
}

// Show button
function showButton() {
    actionArea.innerHTML = "";

    const button = document.createElement("button");

    button.className = "action-btn";
    button.textContent = scenes[currentScene].button;

    button.addEventListener("click", () => {
        if (currentScene === scenes.length - 1) {
            restartStory();
            return;
        }

        button.disabled = true;
        button.style.opacity = "0.5";

        setTimeout(() => {
            showScene(currentScene + 1);
        }, 350);
    });

    actionArea.appendChild(button);
}

// Restart story
function restartStory() {
    clearInterval(typingTimer);
    clearInterval(loadingTimer);

    actionArea.innerHTML = "";
    story.classList.add("hidden");
    loadingIcon.classList.remove("hidden");

    progressFill.style.width = "0%";

    startLoading();
}

// Start website
startLoading();
