const translations = {
    id: {
        home: "Beranda",
        mood: "Cek Mood",
        food: "Pilih Makanan",
        music: "Musik",
        movie: "Film",
        journal: "Jurnal",
        recap: "Rekap Bulanan",
        tagline: "RUANG KECIL UNTUK KEBAHAGIAANMU",
        headline: "Setiap Mood Punya Cerita,",
        headline2: "Dan Setiap Cerita Berarti.",
        description: "Ceritakan perasaanmu hari ini. Biarkan Moodify membantumu menemukan musik, film, makanan, dan kebahagiaan kecil.",
        discover: "Kenali Mood Kamu 💗",
        reminder: "Pengingat Kecil Untukmu 💌",
        reminderText: "Apa pun yang kamu rasakan hari ini, ingatlah bahwa setiap emosi layak untuk dipahami.",
        moodTitle: "Bagaimana Perasaanmu Hari Ini?",
        moodDesc: "Pilih suasana hati yang paling menggambarkan dirimu.",
        journalTitle: "Ceritakan Harimu 💌",
        journalDesc: "Tuliskan apa pun yang ingin kamu ceritakan.",
        journalPlaceholder: "Bagaimana harimu? Ceritakan di sini...",
        save: "Simpan Ceritaku",
        foodTitle: "Saatnya Menentukan Makanan! 🍜",
        foodDesc: "Tidak ada lagi jawaban terserah!",
        musicTitle: "Musik Untuk Mood Kamu 🎧",
        movieTitle: "Film Untuk Mood Kamu 🎬",
        recapTitle: "Perjalanan Mood Kamu ✨",
        generate: "Cari Rekomendasi",
        surprise: "Kejutkan Aku!",
        budget: "Pilih Budget",
        category: "Kategori Makanan",
        all: "Semua",
        monthlyAdvice: "Pesan Kecil Untukmu 💗",
        historyTitle: "Riwayat Mood",
        letterTitle: "Surat Untuk Diriku di Masa Depan 💌"
    },

    en: {
        home: "Home",
        mood: "Mood Check",
        food: "Food Picker",
        music: "Music",
        movie: "Movies",
        journal: "Journal",
        recap: "Monthly Recap",
        tagline: "YOUR LITTLE SPACE OF HAPPINESS",
        headline: "Every Mood Has a Story,",
        headline2: "And Every Story Matters.",
        description: "Tell us how you feel today. Let Moodify help you find music, movies, food, and little happiness.",
        discover: "Discover Your Mood 💗",
        reminder: "A Little Reminder for You 💌",
        reminderText: "Whatever you're feeling today, remember that every emotion deserves to be understood.",
        moodTitle: "How Are You Feeling Today?",
        moodDesc: "Choose the mood that describes you best.",
        journalTitle: "Tell Me About Your Day 💌",
        journalDesc: "Write anything you would like to share.",
        journalPlaceholder: "How was your day? Write your story here...",
        save: "Save My Story",
        foodTitle: "Let's Choose Something to Eat! 🍜",
        foodDesc: "No more saying 'whatever'!",
        musicTitle: "Music For Your Mood 🎧",
        movieTitle: "Movies For Your Mood 🎬",
        recapTitle: "Your Mood Journey ✨",
        generate: "Find Recommendations",
        surprise: "Surprise Me!",
        budget: "Choose Budget",
        category: "Food Category",
        all: "All",
        monthlyAdvice: "A Little Message For You 💗",
        historyTitle: "Mood History",
        letterTitle: "Letters to My Future Self 💌"
    }
};

function setLanguage(lang) {
    const selected = translations[lang] ? lang : "id";

    localStorage.setItem("moodifyLanguage", selected);
    document.documentElement.lang = selected;

    document.querySelectorAll("[data-i18n]").forEach(element => {
        const key = element.dataset.i18n;

        if (translations[selected][key]) {
            element.textContent = translations[selected][key];
        }
    });

    document.querySelectorAll("[data-i18n-placeholder]").forEach(element => {
        const key = element.dataset.i18nPlaceholder;

        if (translations[selected][key]) {
            element.placeholder = translations[selected][key];
        }
    });
}

function initializeLanguage() {
    const saved = localStorage.getItem("moodifyLanguage") || "id";
    const selector = document.getElementById("languageSelect");

    if (selector) {
        selector.value = saved;

        selector.addEventListener("change", () => {
            setLanguage(selector.value);
        });
    }

    setLanguage(saved);
}

document.addEventListener("DOMContentLoaded", initializeLanguage);