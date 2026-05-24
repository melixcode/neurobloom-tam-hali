```javascript id="7l3qvf"
// =========================
// NEUROBLOOM MAIN SCRIPT
// =========================

let currentOnboarding = 0;

const onboardingTexts = [
  "Hi there! I'm NeuroBot 🌸 Your friendly speech buddy!",
  "We'll play games, practice speaking, and grow together!",
  "Earn XP, unlock items, and level up your NeuroBot 🤖",
  "Ready to begin your NeuroBloom journey? 🚀"
];

const userData = {
  name: "Explorer",
  avatar: "🦊",
  xp: 30,
  level: 1,
  streak: 3,
  completedExercises: 0,
  moodHistory: [],
  unlockedItems: [],
  rank: "🌱 Seedling"
};

// =========================
// ONBOARDING
// =========================

const obText = document.getElementById("ob-text");
const obNext = document.getElementById("ob-next");

if(obNext){
  obNext.addEventListener("click", () => {

    currentOnboarding++;

    const dots = document.querySelectorAll(".dot");

    dots.forEach(dot => dot.classList.remove("active"));

    if(currentOnboarding < onboardingTexts.length){

      obText.innerHTML = onboardingTexts[currentOnboarding];

      if(dots[currentOnboarding]){
        dots[currentOnboarding].classList.add("active");
      }

      if(currentOnboarding === onboardingTexts.length - 1){
        obNext.innerText = "Start Adventure 🚀";
      }

    } else {

      switchScreen("screen-login");

    }

  });
}

// =========================
// SCREEN SWITCH
// =========================

function switchScreen(id){

  document.querySelectorAll(".screen").forEach(screen => {
    screen.classList.remove("active");
  });

  document.getElementById(id).classList.add("active");
}

// =========================
// LOGIN MODES
// =========================

function selectMode(mode){

  document.querySelectorAll(".mode-btn").forEach(btn => {
    btn.classList.remove("active");
  });

  document.querySelector(`[data-mode="${mode}"]`).classList.add("active");

  if(mode === "child"){

    document.getElementById("child-login").classList.remove("hidden");
    document.getElementById("parent-login").classList.add("hidden");

  } else {

    document.getElementById("parent-login").classList.remove("hidden");
    document.getElementById("child-login").classList.add("hidden");

  }

}

// =========================
// AVATAR PICKER
// =========================

function pickAvatar(el){

  document.querySelectorAll(".av-opt").forEach(a => {
    a.classList.remove("selected");
  });

  el.classList.add("selected");

  userData.avatar = el.dataset.av;

}

// =========================
// CHILD LOGIN
// =========================

function loginChild(){

  const nameInput = document.getElementById("child-name");

  if(nameInput.value.trim() !== ""){
    userData.name = nameInput.value.trim();
  }

  saveData();

  loadDashboard();

  switchScreen("screen-dashboard");

}

// =========================
// PARENT LOGIN
// =========================

function loginParent(){

  const username = document.getElementById("parent-username").value;
  const password = document.getElementById("parent-password").value;

  if(username === "parent" && password === "1234"){

    loadParentPanel();

    switchScreen("screen-parent");

    showToast("Welcome Parent 👨‍👩‍👧");

  } else {

    showToast("Wrong username or password ❌");

  }

}

// =========================
// LOGOUT
// =========================

function logout(){

  switchScreen("screen-login");

}

// =========================
// TAB SYSTEM
// =========================

function showTab(tabId){

  document.querySelectorAll(".tab-content").forEach(tab => {
    tab.classList.remove("active");
  });

  document.querySelectorAll(".nav-btn").forEach(btn => {
    btn.classList.remove("active");
  });

  document.getElementById(tabId).classList.add("active");

  document
    .querySelector(`[data-tab="${tabId}"]`)
    .classList.add("active");

}

// =========================
// PARENT TAB
// =========================

function showParentTab(tabId){

  document.querySelectorAll(".p-tab").forEach(tab => {
    tab.classList.remove("active");
  });

  document.querySelectorAll(".p-nav").forEach(btn => {
    btn.classList.remove("active");
  });

  document.getElementById(tabId).classList.add("active");

  document
    .querySelector(`[data-ptab="${tabId}"]`)
    .classList.add("active");

}

// =========================
// LOAD DASHBOARD
// =========================

function loadDashboard(){

  document.getElementById("dash-name").innerText =
    `Hello, ${userData.name}!`;

  document.getElementById("dash-avatar").innerText =
    userData.avatar;

  document.getElementById("prog-avatar").innerText =
    userData.avatar;

  document.getElementById("prog-name").innerText =
    userData.name;

  document.getElementById("dash-date").innerText =
    new Date().toDateString();

  updateXP();

  renderExercises();

  renderGames();

  renderBadges();

}

// =========================
// XP SYSTEM
// =========================

function updateXP(){

  const xpPercent = (userData.xp % 100);

  document.getElementById("dash-xp-fill").style.width =
    xpPercent + "%";

  document.getElementById("prog-xp-fill").style.width =
    xpPercent + "%";

  document.getElementById("nb-xp-fill").style.width =
    xpPercent + "%";

  document.getElementById("dash-level-badge").innerText =
    `⭐ Lvl ${userData.level}`;

  document.getElementById("dash-xp-text").innerText =
    `${userData.xp} / ${(userData.level * 100)} XP`;

  document.getElementById("prog-rank").innerText =
    userData.rank;

}

function addXP(amount){

  userData.xp += amount;

  if(userData.xp >= userData.level * 100){

    userData.level++;

    showToast("LEVEL UP! 🚀");

    confettiBurst();

  }

  updateXP();

  saveData();

}

// =========================
// MOOD SYSTEM
// =========================

function setMood(mood){

  userData.moodHistory.push({
    mood,
    date:new Date().toLocaleDateString()
  });

  saveData();

  showToast(`Mood saved: ${mood} 💭`);

}

// =========================
// EXERCISES
// =========================

const exercises = [

  {
    title:"Say BA",
    diff:"easy",
    xp:20,
    icon:"🗣️"
  },

  {
    title:"Repeat MA",
    diff:"easy",
    xp:20,
    icon:"🎤"
  },

  {
    title:"Practice PA-TA",
    diff:"medium",
    xp:30,
    icon:"🌿"
  },

  {
    title:"Sentence Builder",
    diff:"hard",
    xp:50,
    icon:"🌳"
  }

];

function renderExercises(){

  const grid = document.getElementById("exercise-grid");

  if(!grid) return;

  grid.innerHTML = "";

  exercises.forEach((ex,index)=>{

    grid.innerHTML += `
      <div class="activity-card">
        <div class="ac-icon">${ex.icon}</div>

        <div class="ac-info">
          <h4>${ex.title}</h4>
          <p>${ex.diff.toUpperCase()}</p>
        </div>

        <button class="btn-primary small"
        onclick="startExercise(${index})">
        +${ex.xp} XP
        </button>
      </div>
    `;

  });

}

function startExercise(index){

  const ex = exercises[index];

  document.getElementById("exercise-modal")
    .classList.remove("hidden");

  document.getElementById("ex-modal-title")
    .innerText = ex.title;

  document.getElementById("ex-modal-diff")
    .innerText = ex.diff;

}

function closeExercise(){

  document.getElementById("exercise-modal")
    .classList.add("hidden");

}

function simulateListen(){

  showToast("🔊 Playing pronunciation...");

}

function simulateSpeak(){

  document.getElementById("ex-feedback")
    .classList.remove("hidden");

  document.getElementById("feedback-text")
    .innerText = "Amazing pronunciation! 🌸";

  addXP(20);

}

function nextExStep(){

  closeExercise();

}

// =========================
// GAMES
// =========================

const games = [

  {
    title:"Sound Match",
    icon:"🎵"
  },

  {
    title:"Word Pop",
    icon:"💥"
  },

  {
    title:"Memory Cards",
    icon:"🧠"
  }

];

function renderGames(){

  const grid = document.getElementById("games-grid");

  if(!grid) return;

  grid.innerHTML = "";

  games.forEach(game => {

    grid.innerHTML += `
      <div class="activity-card">
        <div class="ac-icon">${game.icon}</div>

        <div class="ac-info">
          <h4>${game.title}</h4>
          <p>Fun learning game!</p>
        </div>

        <button class="btn-primary small"
        onclick="playGame('${game.title}')">
        Play
        </button>
      </div>
    `;

  });

}

function playGame(name){

  showToast(`Launching ${name} 🎮`);

  addXP(15);

}

// =========================
// BADGES
// =========================

const badges = [

  "🌟 First Steps",
  "🔥 3 Day Streak",
  "🎤 Voice Hero",
  "🏆 Practice Star"

];

function renderBadges(){

  const grid = document.getElementById("badges-grid");

  if(!grid) return;

  grid.innerHTML = "";

  badges.forEach(badge => {

    grid.innerHTML += `
      <div class="activity-card">
        <div class="ac-icon">${badge.split(" ")[0]}</div>
        <div class="ac-info">
          <h4>${badge}</h4>
        </div>
      </div>
    `;

  });

}

// =========================
// CHATBOT
// =========================

let currentChatMode = "child";

function setChatMode(mode,el){

  currentChatMode = mode;

  document.querySelectorAll(".chat-mode").forEach(btn=>{
    btn.classList.remove("active");
  });

  el.classList.add("active");

}

function sendChat(){

  const input = document.getElementById("chat-input");

  const text = input.value.trim();

  if(text === "") return;

  addChat("user",text);

  input.value = "";

  setTimeout(()=>{

    let response = "";

    if(currentChatMode === "child"){

      response =
      "You're doing amazing 🌸 Let's keep practicing together!";

    } else {

      response =
      "Progress is improving steadily this week.";

    }

    addChat("bot",response);

  },1000);

}

function sendSugg(btn){

  document.getElementById("chat-input").value =
    btn.innerText;

  sendChat();

}

function addChat(sender,text){

  const box = document.getElementById("chat-messages");

  const msg = document.createElement("div");

  msg.className = `chat-msg ${sender}`;

  msg.innerHTML = `
    <div class="chat-bubble">${text}</div>
  `;

  box.appendChild(msg);

  box.scrollTop = box.scrollHeight;

}

// =========================
// UNLOCK ITEMS
// =========================

function tryUnlock(item){

  if(userData.xp >= 100){

    showToast("Unlocked new item 🎉");

    userData.unlockedItems.push(item);

    addXP(-100);

  } else {

    showToast("Need more XP 🔒");

  }

}

// =========================
// PARENT PANEL
// =========================

function loadParentPanel(){

  document.getElementById("p-avatar").innerText =
    userData.avatar;

  document.getElementById("p-child-name").innerText =
    userData.name;

  document.getElementById("p-level-tag").innerText =
    `Level ${userData.level}`;

  document.getElementById("p-xp").innerText =
    userData.xp;

}

// =========================
// STORAGE
// =========================

function saveData(){

  localStorage.setItem(
    "neuroBloomData",
    JSON.stringify(userData)
  );

}

function loadSavedData(){

  const saved =
    localStorage.getItem("neuroBloomData");

  if(saved){

    const parsed = JSON.parse(saved);

    Object.assign(userData,parsed);

  }

}

// =========================
// TOAST
// =========================

function showToast(text){

  const toast = document.getElementById("toast");

  toast.innerText = text;

  toast.classList.remove("hidden");

  setTimeout(()=>{
    toast.classList.add("hidden");
  },2500);

}

// =========================
// CONFETTI
// =========================

function confettiBurst(){

  const canvas =
    document.getElementById("confetti-canvas");

  const ctx = canvas.getContext("2d");

  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;

  for(let i=0;i<120;i++){

    ctx.fillStyle =
      `hsl(${Math.random()*360},100%,70%)`;

    ctx.fillRect(
      Math.random()*canvas.width,
      Math.random()*canvas.height,
      6,
      10
    );

  }

  setTimeout(()=>{
    ctx.clearRect(0,0,canvas.width,canvas.height);
  },1000);

}

// =========================
// INIT
// =========================

loadSavedData();

loadDashboard();
```
