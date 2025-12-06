/* SCREEN LOGIC */
function showScreen(id){
    document.querySelectorAll(".screen").forEach(s=>s.classList.remove("active"));
    document.getElementById(id).classList.add("active");
}

/* ================= EMOTION WHEEL ================= */

const emotions = {
  happy:["Joyful","Playful","Content","Free","Hopeful","Inspired"],
  sad:["Hurt","Empty","Guilty","Inferior","Lonely","Abandoned"],
  angry:["Mad","Jealous","Frustrated","Annoyed","Betrayed","Resentful"],
  fearful:["Anxious","Worried","Weak","Rejected","Insecure","Helpless"],
  surprised:["Amazed","Shocked","Confused","Startled","Awed"],
  disgusted:["Disapproving","Embarrassed","Revolted","Awful","Nauseated"],
  bad:["Bored","Stressed","Overwhelmed","Tired","Pressured","Unfocused"]
};

function openEmotion(name){
  const list = emotions[name].map(e => `<li>${e}</li>`).join("");
  document.getElementById("emotion-list").innerHTML = `<h2>${name.toUpperCase()}</h2><ul>${list}</ul>`;
}

function home(){
  document.getElementById("emotional-wheel").classList.add("hidden");
  document.getElementById("home").classList.remove("hidden");
}


/* CLICK PETAL → SHOW WORD LIST */
function openEmotionList(type){
    showScreen("emotionListScreen");
    document.getElementById("emotionListTitle").innerText = type.toUpperCase();

    const listBox = document.getElementById("emotionList");
    listBox.innerHTML = "";

    emotions[type].forEach(word=>{
        const btn = document.createElement("button");
        btn.innerText = word;
        btn.onclick = ()=>openEmotionDetail(word);
        listBox.appendChild(btn);
    });
}


/* SAMPLE DETAIL (AUTO GENERATES — everything else will show placeholder) */
const detailDB = {
    "Lonely":{
        meaning:"Feeling disconnected, unseen or longing for connection.",
        why:"Lack of belonging, feeling excluded, breakups, transitions.",
        help:["Speak to one friend","Journal thoughts","Join group activity","Mindful walk"],
        exercise:["Write 3 kind lines to yourself","Message 1 person today","List things you appreciate in life"],
        videos:["https://www.youtube.com/embed/SF1sqvbZLrw"]
    },
    "Anxious":{
        meaning:"Uneasy, racing thoughts and fear of future.",
        why:"Academic pressure, comparison, expectations, uncertainty.",
        help:["Breathing 4-6 rhythm","Digital detox","Reality-check thoughts"],
        exercise:["5-4-3-2-1 grounding","Write fear → challenge it"],
        videos:["https://www.youtube.com/embed/5DqTuWve9t8"]
    }
};


/* WORD CLICK → SHOW DETAIL */
function openEmotionDetail(word){
    showScreen("emotionDetail");

    document.getElementById("detailTitle").innerText = word;

    const data = detailDB[word] || {
        meaning:"Reflection coming soon.",
        why:"Reflection coming soon.",
        help:["Content updating soon."],
        exercise:["Try deep breathing for 1 minute"],
        videos:[]
    };

    document.getElementById("detailMeaning").innerHTML = `<div class="card-block"><h3>Meaning</h3><p>${data.meaning}</p></div>`;
    document.getElementById("detailWhy").innerHTML    = `<div class="card-block"><h3>Why it happens</h3><p>${data.why}</p></div>`;

    document.getElementById("detailHelp").innerHTML =
        `<div class="card-block"><h3>How to handle</h3><ul>${data.help.map(h=>`<li>${h}</li>`).join("")}</ul></div>`;

    document.getElementById("detailExercise").innerHTML =
        `<div class="card-block"><h3>Try Right Now</h3><ul>${data.exercise.map(h=>`<li>${h}</li>`).join("")}</ul></div>`;

    document.getElementById("detailVideos").innerHTML =
        data.videos.map(v=>`<iframe src="${v}" allowfullscreen></iframe>`).join("");
}


/* BACK */
function goBack(){ history.back(); }