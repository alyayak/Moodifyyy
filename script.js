document.addEventListener("DOMContentLoaded", () => {
    const today = new Date().toLocaleDateString("en-CA");

    const entries = JSON.parse(localStorage.getItem("moodEntries") || "[]");

    const existing = entries.find(entry => entry.date === today);

    if (existing) {
        selectedMood = existing.mood;

        document.getElementById("dailyStory").value = existing.story || "";

        const cards = document.querySelectorAll("#moodOptions .card");

        const index = moodOptions.findIndex(item => item.id === existing.mood);

        if (cards[index]) {
            cards[index].classList.add("selected");
        }
    }

    const letterForm = document.getElementById("letterForm");

    if (letterForm) {
        const savedLetter = localStorage.getItem("futureLetter");

        document.getElementById("futureLetter").value = savedLetter || "";

        letterForm.addEventListener("submit", event => {
            event.preventDefault();

            localStorage.setItem(
                "futureLetter",
                document.getElementById("futureLetter").value
            );

            alert("Surat masa depanmu berhasil disimpan! 💌");
        });
    }

    renderHistory();
    renderRecap();
});