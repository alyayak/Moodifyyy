function renderHistory() {
    const entries = JSON.parse(localStorage.getItem("moodEntries") || "[]");
    const container = document.getElementById("historyList");

    if (!container) return;

    if (!entries.length) {
        container.innerHTML = "<p>Belum ada riwayat mood.</p>";
        return;
    }

    container.innerHTML = [...entries].reverse().map(entry => {
        const mood = moodOptions.find(item => item.id === entry.mood);

        return `
            <div class="history-item">
                <strong>${entry.date}</strong>
                <p>${mood ? mood.emoji + " " + mood.idName : entry.mood}</p>
                <p>${escapeHTML(entry.story || "Tidak ada cerita.")}</p>
            </div>
        `;
    }).join("");
}

function renderRecap() {
    const entries = JSON.parse(localStorage.getItem("moodEntries") || "[]");

    const now = new Date();

    const monthEntries = entries.filter(entry => {
        const date = new Date(entry.date + "T12:00:00");

        return date.getMonth() === now.getMonth() &&
               date.getFullYear() === now.getFullYear();
    });

    const counts = {};

    monthEntries.forEach(entry => {
        counts[entry.mood] = (counts[entry.mood] || 0) + 1;
    });

    const sorted = Object.entries(counts).sort((a, b) => b[1] - a[1]);

    const total = monthEntries.length;

    const container = document.getElementById("recapResult");

    if (!container) return;

    if (!total) {
        container.innerHTML = "<p>Belum ada catatan mood bulan ini. Mulailah mencatat harimu! 💗</p>";
        return;
    }

    const mood = moodOptions.find(item => item.id === sorted[0][0]);

    container.innerHTML = `
        <div class="stats">
            <div class="stat-card">
                <h3>${total}</h3>
                <p>Hari tercatat</p>
            </div>
            <div class="stat-card">
                <h3>${Object.keys(counts).length}</h3>
                <p>Jenis mood</p>
            </div>
            <div class="stat-card">
                <h3>${mood.emoji}</h3>
                <p>Mood terbanyak: ${mood.idName}</p>
            </div>
        </div>

        <h3 style="margin-top:25px;">Mood Breakdown</h3>

        ${sorted.map(([id, count]) => {
            const item = moodOptions.find(m => m.id === id);
            const percentage = Math.round(count / total * 100);

            return `
                <div class="history-item">
                    <strong>${item.emoji} ${item.idName}</strong>
                    <p>${count} hari · ${percentage}%</p>
                </div>
            `;
        }).join("")}
    `;

    generateAdvice();
}

function generateAdvice() {
    const entries = JSON.parse(localStorage.getItem("moodEntries") || "[]");

    const now = new Date();

    const current = entries.filter(entry => {
        const date = new Date(entry.date + "T12:00:00");

        return date.getMonth() === now.getMonth() &&
               date.getFullYear() === now.getFullYear();
    });

    const advice = document.getElementById("monthlyAdvice");

    if (!advice || !current.length) return;

    const counts = {};

    current.forEach(entry => {
        counts[entry.mood] = (counts[entry.mood] || 0) + 1;
    });

    const dominant = Object.entries(counts).sort((a, b) => b[1] - a[1])[0][0];

    const stories = current.map(entry => entry.story).join(" ").toLowerCase();

    let message = "";

    if (dominant === "sad") {
        message = "Bulan ini mungkin terasa cukup berat. Tidak apa-apa jika kamu belum bisa menyelesaikan semuanya. Beri dirimu waktu dan jangan ragu mencari dukungan dari orang yang kamu percaya.";
    } else if (dominant === "happy") {
        message = "Banyak momen bahagia menghiasi bulanmu! Terus hargai hal-hal kecil yang membuatmu tersenyum dan bagikan kebahagiaan itu kepada orang di sekitarmu.";
    } else if (dominant === "tired") {
        message = "Kamu mungkin sedang menjalani banyak hal sekaligus. Ingat, beristirahat juga bagian dari perjalanan. Kamu tidak harus produktif setiap waktu.";
    } else if (dominant === "anxious") {
        message = "Terima kasih sudah melewati bulan ini. Cobalah menjalani semuanya satu per satu. Kamu tidak harus mengetahui semua jawaban sekarang.";
    } else if (dominant === "angry") {
        message = "Setiap perasaan punya alasan. Beri dirimu ruang untuk memahami apa yang membuatmu kesal dan cari cara yang sehat untuk mengungkapkannya.";
    } else if (dominant === "love") {
        message = "Semoga bulan ini dipenuhi kehangatan. Jangan lupa memberikan perhatian dan kasih sayang kepada dirimu sendiri juga.";
    } else {
        message = "Terima kasih sudah mencatat perjalanan perasaanmu bulan ini. Terus kenali dirimu, hargai setiap proses, dan jalani hari berikutnya dengan perlahan.";
    }

    if (stories.includes("tugas") || stories.includes("deadline")) {
        message += " Catatanmu juga menunjukkan bahwa kesibukan mungkin menjadi bagian dari harimu. Coba atur prioritas dan kerjakan semuanya secara bertahap.";
    }

    if (stories.includes("teman") || stories.includes("keluarga")) {
        message += " Hubungan dengan orang-orang terdekat juga tampaknya berarti dalam perjalananmu. Jangan lupa menjaga komunikasi yang baik.";
    }

    if (stories.includes("kuliah") || stories.includes("sekolah")) {
        message += " Ingat, proses belajar membutuhkan waktu. Apresiasi setiap kemajuan kecil yang berhasil kamu capai.";
    }

    advice.textContent = message;
}

function escapeHTML(value) {
    return String(value).replace(/[&<>"']/g, character => ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#039;"
    })[character]);
}

document.addEventListener("DOMContentLoaded", () => {
    renderHistory();
    renderRecap();
});