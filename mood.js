let selectedMood = "";

const moodOptions = [
    { id: "happy", emoji: "🥰", name: "Happy", idName: "Senang" },
    { id: "sad", emoji: "🥺", name: "Sad", idName: "Sedih" },
    { id: "angry", emoji: "😤", name: "Angry", idName: "Marah" },
    { id: "tired", emoji: "😴", name: "Tired", idName: "Lelah" },
    { id: "confused", emoji: "😵‍💫", name: "Confused", idName: "Bingung" },
    { id: "love", emoji: "💗", name: "In Love", idName: "Jatuh Cinta" },
    { id: "calm", emoji: "😌", name: "Calm", idName: "Tenang" },
    { id: "excited", emoji: "🤩", name: "Excited", idName: "Antusias" },
    { id: "anxious", emoji: "😟", name: "Anxious", idName: "Cemas" }
];

function renderMoods() {
    const container = document.getElementById("moodOptions");
    if (!container) return;

    container.innerHTML = moodOptions.map(mood => `
        <div class="card" onclick="selectMood('${mood.id}', this)">
            <span class="emoji">${mood.emoji}</span>
            <h3>${mood.idName}</h3>
            <p>${mood.name}</p>
        </div>
    `).join("");
}

function selectMood(mood, element) {
    selectedMood = mood;

    document.querySelectorAll("#moodOptions .card").forEach(card => {
        card.classList.remove("selected");
    });

    element.classList.add("selected");
}

function saveMood() {
    if (!selectedMood) {
        alert("Silakan pilih mood terlebih dahulu!");
        return;
    }

    const story = document.getElementById("dailyStory").value.trim();

    const entries = JSON.parse(localStorage.getItem("moodEntries") || "[]");

    const today = new Date().toLocaleDateString("en-CA");

    const existingIndex = entries.findIndex(item => item.date === today);

    const newEntry = {
        date: today,
        mood: selectedMood,
        story: story
    };

    if (existingIndex >= 0) {
        entries[existingIndex] = newEntry;
    } else {
        entries.push(newEntry);
    }

    localStorage.setItem("moodEntries", JSON.stringify(entries));

    alert("Mood dan ceritamu berhasil disimpan! 💗");

    selectedMood = "";
    document.getElementById("dailyStory").value = "";

    renderMoods();
    renderHistory();
    renderRecap();
    generateAdvice();
}

document.addEventListener("DOMContentLoaded", renderMoods);