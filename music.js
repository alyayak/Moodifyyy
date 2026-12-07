// ======================================
// MOODIFY - MUSIC MATCH
// 100 SONGS, NO API REQUIRED
// ======================================

const musicList = [

    // HAPPY
    { mood: "happy", title: "Espresso", artist: "Sabrina Carpenter", year: 2024, genre: "Pop" },
    { mood: "happy", title: "Happy", artist: "Pharrell Williams", year: 2013, genre: "Pop" },
    { mood: "happy", title: "Can't Stop the Feeling!", artist: "Justin Timberlake", year: 2016, genre: "Pop" },
    { mood: "happy", title: "Shake It Off", artist: "Taylor Swift", year: 2014, genre: "Pop" },
    { mood: "happy", title: "Dynamite", artist: "BTS", year: 2020, genre: "K-Pop" },
    { mood: "happy", title: "Permission to Dance", artist: "BTS", year: 2021, genre: "K-Pop" },
    { mood: "happy", title: "Sunday Best", artist: "Surfaces", year: 2019, genre: "Indie" },
    { mood: "happy", title: "Melukis Senja", artist: "Budi Doremi", year: 2020, genre: "Indonesia" },
    { mood: "happy", title: "Sialan", artist: "Juicy Luicy", year: 2023, genre: "Indonesia" },
    { mood: "happy", title: "Golden", artist: "HUNTR/X", year: 2025, genre: "Pop" },

    // SAD
    { mood: "sad", title: "Birds of a Feather", artist: "Billie Eilish", year: 2024, genre: "Pop" },
    { mood: "sad", title: "The Night We Met", artist: "Lord Huron", year: 2015, genre: "Indie" },
    { mood: "sad", title: "Someone Like You", artist: "Adele", year: 2011, genre: "Pop" },
    { mood: "sad", title: "When I Was Your Man", artist: "Bruno Mars", year: 2012, genre: "Pop" },
    { mood: "sad", title: "All I Want", artist: "Kodaline", year: 2013, genre: "Indie" },
    { mood: "sad", title: "Eight", artist: "IU", year: 2020, genre: "K-Pop" },
    { mood: "sad", title: "Spring Day", artist: "BTS", year: 2017, genre: "K-Pop" },
    { mood: "sad", title: "Tak Segampang Itu", artist: "Anggi Marito", year: 2022, genre: "Indonesia" },
    { mood: "sad", title: "Komang", artist: "Raim Laode", year: 2022, genre: "Indonesia" },
    { mood: "sad", title: "Die With A Smile", artist: "Lady Gaga & Bruno Mars", year: 2024, genre: "Pop" },

    // LOVE
    { mood: "love", title: "Perfect", artist: "Ed Sheeran", year: 2017, genre: "Pop" },
    { mood: "love", title: "Until I Found You", artist: "Stephen Sanchez", year: 2021, genre: "Pop" },
    { mood: "love", title: "Lover", artist: "Taylor Swift", year: 2019, genre: "Pop" },
    { mood: "love", title: "A Thousand Years", artist: "Christina Perri", year: 2011, genre: "Pop" },
    { mood: "love", title: "Blue", artist: "Yung Kai", year: 2024, genre: "Pop" },
    { mood: "love", title: "Every Summertime", artist: "NIKI", year: 2021, genre: "R&B" },
    { mood: "love", title: "Love Lee", artist: "AKMU", year: 2023, genre: "K-Pop" },
    { mood: "love", title: "Darling", artist: "SEVENTEEN", year: 2022, genre: "K-Pop" },
    { mood: "love", title: "Akad", artist: "Payung Teduh", year: 2017, genre: "Indonesia" },
    { mood: "love", title: "Teman Hidup", artist: "Tulus", year: 2011, genre: "Indonesia" },

    // TIRED
    { mood: "tired", title: "Sunset Lover", artist: "Petit Biscuit", year: 2015, genre: "Electronic" },
    { mood: "tired", title: "Ocean Eyes", artist: "Billie Eilish", year: 2016, genre: "Indie" },
    { mood: "tired", title: "The One That Got Away", artist: "Katy Perry", year: 2010, genre: "Pop" },
    { mood: "tired", title: "Coffee", artist: "beabadoobee", year: 2017, genre: "Indie" },
    { mood: "tired", title: "Through the Night", artist: "IU", year: 2017, genre: "K-Pop" },
    { mood: "tired", title: "11:11", artist: "TAEYEON", year: 2016, genre: "K-Pop" },
    { mood: "tired", title: "Rehat", artist: "Kunto Aji", year: 2018, genre: "Indonesia" },
    { mood: "tired", title: "Secukupnya", artist: "Hindia", year: 2019, genre: "Indonesia" },
    { mood: "tired", title: "Sampai Jadi Debu", artist: "Banda Neira", year: 2016, genre: "Indie" },
    { mood: "tired", title: "Best Part", artist: "Daniel Caesar ft. H.E.R.", year: 2017, genre: "R&B" },

    // CALM
    { mood: "calm", title: "Weightless", artist: "Marconi Union", year: 2011, genre: "Ambient" },
    { mood: "calm", title: "River Flows in You", artist: "Yiruma", year: 2001, genre: "Instrumental" },
    { mood: "calm", title: "Nuvole Bianche", artist: "Ludovico Einaudi", year: 2004, genre: "Instrumental" },
    { mood: "calm", title: "Bloom", artist: "The Paper Kites", year: 2013, genre: "Indie" },
    { mood: "calm", title: "Best Friend", artist: "Rex Orange County", year: 2017, genre: "Indie" },
    { mood: "calm", title: "Love Wins All", artist: "IU", year: 2024, genre: "K-Pop" },
    { mood: "calm", title: "Ditto", artist: "NewJeans", year: 2022, genre: "K-Pop" },
    { mood: "calm", title: "Rehat", artist: "Kunto Aji", year: 2018, genre: "Indonesia" },
    { mood: "calm", title: "Untuk Perempuan yang Sedang Dalam Pelukan", artist: "Payung Teduh", year: 2012, genre: "Indonesia" },
    { mood: "calm", title: "Satu-Satu", artist: "Idgitaf", year: 2023, genre: "Indonesia" },

    // EXCITED
    { mood: "excited", title: "APT.", artist: "ROSÉ & Bruno Mars", year: 2024, genre: "Pop" },
    { mood: "excited", title: "Levitating", artist: "Dua Lipa", year: 2020, genre: "Pop" },
    { mood: "excited", title: "Blinding Lights", artist: "The Weeknd", year: 2019, genre: "Pop" },
    { mood: "excited", title: "Uptown Funk", artist: "Mark Ronson ft. Bruno Mars", year: 2014, genre: "Pop" },
    { mood: "excited", title: "Super Shy", artist: "NewJeans", year: 2023, genre: "K-Pop" },
    { mood: "excited", title: "How You Like That", artist: "BLACKPINK", year: 2020, genre: "K-Pop" },
    { mood: "excited", title: "God's Menu", artist: "Stray Kids", year: 2020, genre: "K-Pop" },
    { mood: "excited", title: "Jiwa yang Bersedih", artist: "Ghea Indrawari", year: 2023, genre: "Indonesia" },
    { mood: "excited", title: "Rayuan Perempuan Gila", artist: "Nadin Amizah", year: 2023, genre: "Indonesia" },
    { mood: "excited", title: "Lantas", artist: "Juicy Luicy", year: 2020, genre: "Indonesia" },

    // ANGRY
    { mood: "angry", title: "Believer", artist: "Imagine Dragons", year: 2017, genre: "Rock" },
    { mood: "angry", title: "Stronger", artist: "Kelly Clarkson", year: 2011, genre: "Pop" },
    { mood: "angry", title: "Roar", artist: "Katy Perry", year: 2013, genre: "Pop" },
    { mood: "angry", title: "Look What You Made Me Do", artist: "Taylor Swift", year: 2017, genre: "Pop" },
    { mood: "angry", title: "God's Menu", artist: "Stray Kids", year: 2020, genre: "K-Pop" },
    { mood: "angry", title: "MIC Drop", artist: "BTS", year: 2017, genre: "K-Pop" },
    { mood: "angry", title: "Toxic", artist: "Britney Spears", year: 2003, genre: "Pop" },
    { mood: "angry", title: "Evaluasi", artist: "Hindia", year: 2019, genre: "Indonesia" },
    { mood: "angry", title: "Secukupnya", artist: "Hindia", year: 2019, genre: "Indonesia" },
    { mood: "angry", title: "Pelukku untuk Pelikmu", artist: "Fiersa Besari", year: 2019, genre: "Indonesia" },

    // CONFUSED
    { mood: "confused", title: "Vienna", artist: "Billy Joel", year: 1977, genre: "Pop" },
    { mood: "confused", title: "Everybody's Changing", artist: "Keane", year: 2004, genre: "Rock" },
    { mood: "confused", title: "The Scientist", artist: "Coldplay", year: 2002, genre: "Rock" },
    { mood: "confused", title: "Liability", artist: "Lorde", year: 2017, genre: "Pop" },
    { mood: "confused", title: "Eight", artist: "IU", year: 2020, genre: "K-Pop" },
    { mood: "confused", title: "Blue & Grey", artist: "BTS", year: 2020, genre: "K-Pop" },
    { mood: "confused", title: "Untuk Hati yang Terluka", artist: "Isyana Sarasvati", year: 2019, genre: "Indonesia" },
    { mood: "confused", title: "Beranjak Dewasa", artist: "Nadin Amizah", year: 2020, genre: "Indonesia" },
    { mood: "confused", title: "Mendarah", artist: "Nadin Amizah", year: 2020, genre: "Indonesia" },
    { mood: "confused", title: "Runtuh", artist: "Feby Putri ft. Fiersa Besari", year: 2021, genre: "Indonesia" },

    // ANXIOUS
    { mood: "anxious", title: "Breathe Me", artist: "Sia", year: 2004, genre: "Pop" },
    { mood: "anxious", title: "Fix You", artist: "Coldplay", year: 2005, genre: "Rock" },
    { mood: "anxious", title: "Vienna", artist: "Billy Joel", year: 1977, genre: "Pop" },
    { mood: "anxious", title: "Matilda", artist: "Harry Styles", year: 2022, genre: "Pop" },
    { mood: "anxious", title: "Hug", artist: "SEVENTEEN", year: 2019, genre: "K-Pop" },
    { mood: "anxious", title: "That's Okay", artist: "D.O.", year: 2019, genre: "K-Pop" },
    { mood: "anxious", title: "Satu-Satu", artist: "Idgitaf", year: 2023, genre: "Indonesia" },
    { mood: "anxious", title: "Rehat", artist: "Kunto Aji", year: 2018, genre: "Indonesia" },
    { mood: "anxious", title: "Tenang", artist: "Yura Yunita", year: 2021, genre: "Indonesia" },
    { mood: "anxious", title: "Untuk Hati yang Terluka", artist: "Isyana Sarasvati", year: 2019, genre: "Indonesia" },

    // BORED
    { mood: "bored", title: "As It Was", artist: "Harry Styles", year: 2022, genre: "Pop" },
    { mood: "bored", title: "Dance The Night", artist: "Dua Lipa", year: 2023, genre: "Pop" },
    { mood: "bored", title: "Super Shy", artist: "NewJeans", year: 2023, genre: "K-Pop" },
    { mood: "bored", title: "Queencard", artist: "(G)I-DLE", year: 2023, genre: "K-Pop" },
    { mood: "bored", title: "Ddu-Du Ddu-Du", artist: "BLACKPINK", year: 2018, genre: "K-Pop" },
    { mood: "bored", title: "Mangu", artist: "Fourtwnty", year: 2022, genre: "Indonesia" },
    { mood: "bored", title: "Bertaut", artist: "Nadin Amizah", year: 2020, genre: "Indonesia" },
    { mood: "bored", title: "Hati-Hati di Jalan", artist: "Tulus", year: 2022, genre: "Indonesia" },
    { mood: "bored", title: "Monokrom", artist: "Tulus", year: 2016, genre: "Indonesia" },
    { mood: "bored", title: "Kisah Kasih di Sekolah", artist: "Chrisye", year: 2002, genre: "Indonesia" }
];


// ======================================
// GET LATEST MOOD
// ======================================

function getMusicMood() {
    const entries = JSON.parse(localStorage.getItem("moodEntries") || "[]");

    if (!entries.length) return "";

    return entries[entries.length - 1].mood;
}


// ======================================
// CREATE YOUTUBE LINK
// ======================================

function getYouTubeLink(song) {
    const query = encodeURIComponent(song.title + " " + song.artist);
    return `https://www.youtube.com/results?search_query=${query}`;
}


// ======================================
// DISPLAY SONG
// ======================================

function displayMusic(songs) {
    const container = document.getElementById("musicResult");

    if (!container) return;

    if (!songs.length) {
        container.innerHTML = `
            <div class="music-empty">
                <span>🎧</span>
                <h3>No songs found</h3>
                <p>Try choosing another genre.</p>
            </div>
        `;
        return;
    }

    container.innerHTML = songs.map(song => `
        <div class="music-card">
            <div class="music-icon">🎵</div>

            <div class="music-info">
                <span class="music-genre">${song.genre}</span>

                <h3>${song.title}</h3>

                <p>${song.artist} · ${song.year}</p>

                <a href="${getYouTubeLink(song)}"
                   target="_blank"
                   rel="noopener noreferrer"
                   class="music-link">
                   ▶ Listen on YouTube
                </a>
            </div>
        </div>
    `).join("");
}


// ======================================
// GET SELECTED GENRE
// ======================================

function getSelectedMusicGenre() {
    const genreSelect = document.getElementById("musicGenre");

    return genreSelect ? genreSelect.value : "all";
}


// ======================================
// RECOMMEND MUSIC BASED ON MOOD
// ======================================

function recommendMusic() {
    const mood = getMusicMood();
    const genre = getSelectedMusicGenre();

    if (!mood) {
        document.getElementById("musicResult").innerHTML = `
            <div class="music-empty">
                <span>💗</span>
                <h3>Choose Your Mood First!</h3>
                <p>Save your daily mood to get music recommendations.</p>
            </div>
        `;
        return;
    }

    let results = musicList.filter(song => song.mood === mood);

    if (genre !== "all") {
        results = results.filter(song => song.genre === genre);
    }

    displayMusic(results);
}


// ======================================
// SURPRISE ME
// ======================================

function surpriseMusic() {
    const mood = getMusicMood();
    const genre = getSelectedMusicGenre();

    if (!mood) {
        document.getElementById("musicResult").innerHTML = `
            <div class="music-empty">
                <span>💗</span>
                <h3>Choose Your Mood First!</h3>
                <p>Save your daily mood before discovering a song.</p>
            </div>
        `;
        return;
    }

    let results = musicList.filter(song => song.mood === mood);

    if (genre !== "all") {
        results = results.filter(song => song.genre === genre);
    }

    if (!results.length) {
        displayMusic([]);
        return;
    }

    const randomSong = results[Math.floor(Math.random() * results.length)];

    displayMusic([randomSong]);
}