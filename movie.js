// ==========================================
// MOODIFY - MOVIE MATCH
// 100 FILM TANPA API
// ==========================================

const movies = [
    // HAPPY
    ["Inside Out 2",2024,"Animation","happy","😊","Riley menghadapi berbagai emosi baru saat memasuki masa remaja."],
    ["The Super Mario Bros. Movie",2023,"Adventure","happy","🍄","Petualangan Mario dan Luigi di dunia Mushroom Kingdom."],
    ["Paddington 2",2017,"Comedy","happy","🐻","Paddington berusaha menemukan hadiah sempurna untuk ulang tahun Aunt Lucy."],
    ["Wonka",2023,"Fantasy","happy","🍫","Kisah awal perjalanan Willy Wonka menjadi pembuat cokelat terkenal."],
    ["Barbie",2023,"Comedy","happy","🎀","Barbie memulai perjalanan menemukan arti kehidupan di dunia nyata."],
    ["The Parent Trap",1998,"Comedy","happy","👭","Dua saudara kembar yang terpisah bertemu secara tidak sengaja."],
    ["Mamma Mia!",2008,"Musical","happy","🎤","Seorang calon pengantin berusaha menemukan identitas ayahnya."],
    ["The Princess Diaries",2001,"Comedy","happy","👑","Seorang remaja mengetahui bahwa dirinya merupakan keturunan kerajaan."],
    ["Enchanted",2007,"Fantasy","happy","✨","Seorang putri dongeng terjebak di dunia manusia."],
    ["Despicable Me",2010,"Animation","happy","🍌","Seorang penjahat terkenal mengalami perubahan setelah bertemu tiga anak."],

    // SAD
    ["Coco",2017,"Animation","sad","🎸","Miguel melakukan perjalanan ke dunia arwah untuk memahami sejarah keluarganya."],
    ["Wonder",2017,"Drama","sad","💛","Seorang anak berusaha menjalani kehidupan sekolah dan menemukan teman."],
    ["The Wild Robot",2024,"Animation","sad","🤖","Sebuah robot belajar bertahan hidup dan membangun hubungan dengan hewan."],
    ["A Man Called Otto",2022,"Drama","sad","🏡","Kehidupan seorang pria berubah setelah bertemu tetangga baru."],
    ["The Fault in Our Stars",2014,"Romance","sad","🌻","Dua remaja bertemu dan membangun hubungan yang berarti."],
    ["Me Before You",2016,"Romance","sad","🌷","Seorang perempuan menjadi pendamping seorang pria yang kehidupannya berubah."],
    ["Bridge to Terabithia",2007,"Fantasy","sad","🌳","Dua sahabat menciptakan dunia imajinasi mereka sendiri."],
    ["Five Feet Apart",2019,"Romance","sad","💙","Dua remaja saling mengenal ketika menjalani perawatan di rumah sakit."],
    ["The Pursuit of Happyness",2006,"Drama","sad","🌈","Seorang ayah berjuang membangun kehidupan yang lebih baik untuk anaknya."],
    ["Hachi: A Dog's Tale",2009,"Drama","sad","🐕","Kisah kesetiaan seekor anjing kepada pemiliknya."],

    // ANGRY
    ["The Devil Wears Prada",2006,"Comedy","angry","👠","Seorang asisten muda menghadapi dunia kerja majalah fashion."],
    ["Legally Blonde",2001,"Comedy","angry","💗","Elle Woods membuktikan kemampuannya di sekolah hukum."],
    ["Enola Holmes",2020,"Mystery","angry","🔎","Enola memulai petualangan untuk mencari ibunya yang menghilang."],
    ["The Hunger Games",2012,"Action","angry","🏹","Katniss memasuki kompetisi berbahaya demi melindungi orang yang dicintainya."],
    ["Mulan",1998,"Animation","angry","⚔️","Mulan menyamar untuk menggantikan ayahnya dalam pasukan kerajaan."],
    ["Cruella",2021,"Comedy","angry","🖤","Kisah awal seorang desainer fashion dengan kepribadian unik."],
    ["Black Panther",2018,"Action","angry","🐈‍⬛","T'Challa menghadapi tantangan sebagai pemimpin Wakanda."],
    ["The Maze Runner",2014,"Sci-Fi","angry","🏃","Sekelompok remaja berusaha menemukan jalan keluar dari labirin."],
    ["Captain Marvel",2019,"Action","angry","⭐","Carol Danvers menemukan jati dirinya sebagai seorang pahlawan."],
    ["Hidden Figures",2016,"Drama","angry","🚀","Tiga perempuan berperan penting dalam program luar angkasa NASA."],

    // TIRED
    ["My Neighbor Totoro",1988,"Animation","tired","🌳","Dua saudara menemukan makhluk ajaib di lingkungan rumah mereka."],
    ["Kiki's Delivery Service",1989,"Animation","tired","🧹","Seorang penyihir muda memulai kehidupan mandiri di kota baru."],
    ["The Intern",2015,"Comedy","tired","💼","Seorang pensiunan memulai pekerjaan baru sebagai peserta magang."],
    ["Chef",2014,"Comedy","tired","🍳","Seorang koki memulai usaha makanan melalui perjalanan kuliner."],
    ["Ratatouille",2007,"Animation","tired","🐀","Seekor tikus memiliki impian menjadi koki terkenal di Paris."],
    ["Luca",2021,"Animation","tired","🌊","Dua sahabat menikmati musim panas penuh petualangan di Italia."],
    ["Ponyo",2008,"Animation","tired","🐟","Persahabatan seorang anak dengan makhluk laut ajaib."],
    ["The Secret Life of Walter Mitty",2013,"Adventure","tired","📷","Seorang pria memulai perjalanan yang mengubah kehidupannya."],
    ["Finding Dory",2016,"Animation","tired","🐠","Dory berpetualang untuk menemukan kembali keluarganya."],
    ["The Holiday",2006,"Romance","tired","🏡","Dua perempuan bertukar rumah dan menemukan pengalaman baru."],

    // CONFUSED
    ["Soul",2020,"Animation","confused","🎹","Seorang musisi mencoba memahami makna kehidupan dan tujuan dirinya."],
    ["The Truman Show",1998,"Sci-Fi","confused","📺","Seorang pria mulai mempertanyakan kenyataan kehidupannya."],
    ["Everything Everywhere All at Once",2022,"Sci-Fi","confused","🌌","Seorang perempuan menghadapi berbagai kemungkinan kehidupan paralel."],
    ["Inception",2010,"Sci-Fi","confused","🌀","Sekelompok orang menjalankan misi melalui dunia mimpi."],
    ["Interstellar",2014,"Sci-Fi","confused","🚀","Sekelompok penjelajah mencari kemungkinan tempat tinggal baru bagi manusia."],
    ["Shutter Island",2010,"Mystery","confused","🏝️","Seorang penyelidik datang ke pulau untuk menyelidiki kasus misterius."],
    ["The Prestige",2006,"Mystery","confused","🎩","Dua pesulap terlibat persaingan untuk menciptakan pertunjukan terbaik."],
    ["Knives Out",2019,"Mystery","confused","🔪","Seorang detektif menyelidiki kematian misterius seorang penulis."],
    ["The Adam Project",2022,"Sci-Fi","confused","⏳","Seorang pilot penjelajah waktu bertemu dirinya saat masih kecil."],
    ["The Curious Case of Benjamin Button",2008,"Fantasy","confused","⌛","Seorang pria mengalami proses penuaan yang tidak biasa."],

    // LOVE
    ["Flipped",2010,"Romance","love","💕","Dua anak memiliki pandangan berbeda tentang perasaan mereka."],
    ["To All the Boys I've Loved Before",2018,"Romance","love","💌","Surat cinta pribadi seorang remaja tiba-tiba terkirim kepada penerimanya."],
    ["10 Things I Hate About You",1999,"Romance","love","🌹","Kehidupan percintaan dua saudara menghadirkan berbagai kejutan."],
    ["Pride & Prejudice",2005,"Romance","love","🌷","Elizabeth Bennet mengenal seorang pria dengan kepribadian yang rumit."],
    ["The Notebook",2004,"Romance","love","📖","Kisah cinta dua orang yang memiliki latar belakang berbeda."],
    ["Love, Rosie",2014,"Romance","love","💌","Dua sahabat menghadapi perjalanan panjang dalam hubungan mereka."],
    ["The Half of It",2020,"Romance","love","📚","Seorang siswi membantu temannya menulis surat cinta."],
    ["Crazy Rich Asians",2018,"Comedy","love","💎","Seorang perempuan mengenal keluarga kekasihnya yang sangat kaya."],
    ["La La Land",2016,"Musical","love","🎹","Seorang musisi dan aktris mengejar impian di Los Angeles."],
    ["The Princess Diaries 2",2004,"Romance","love","👑","Mia menghadapi tanggung jawab baru sebagai calon ratu."],

    // CALM
    ["Little Women",2019,"Drama","calm","📚","Empat saudara perempuan tumbuh dan mengejar impian masing-masing."],
    ["Whisper of the Heart",1995,"Animation","calm","🎻","Seorang siswi menemukan inspirasi untuk mengembangkan bakatnya."],
    ["Howl's Moving Castle",2004,"Fantasy","calm","🏰","Seorang gadis bertemu penyihir dan memulai petualangan ajaib."],
    ["The Secret World of Arrietty",2010,"Animation","calm","🍃","Keluarga manusia kecil hidup secara tersembunyi di sebuah rumah."],
    ["A Little Princess",1995,"Drama","calm","🌸","Seorang anak mempertahankan harapan dalam keadaan sulit."],
    ["The Chronicles of Narnia",2005,"Fantasy","calm","🦁","Empat saudara menemukan dunia ajaib melalui sebuah lemari."],
    ["The Grand Budapest Hotel",2014,"Comedy","calm","🏨","Petualangan seorang petugas hotel dan pegawai muda di Eropa."],
    ["The Peanuts Movie",2015,"Animation","calm","🐶","Charlie Brown menjalani berbagai petualangan bersama teman-temannya."],
    ["Mary Poppins Returns",2018,"Musical","calm","☂️","Seorang pengasuh ajaib kembali membawa kebahagiaan bagi keluarga."],
    ["The Sound of Music",1965,"Musical","calm","🎶","Seorang pengasuh memperkenalkan musik kepada keluarga besar."],

    // EXCITED
    ["Spider-Man: Across the Spider-Verse",2023,"Animation","excited","🕷️","Miles Morales menjelajahi berbagai dunia Spider-Man."],
    ["Jumanji: Welcome to the Jungle",2017,"Adventure","excited","🎮","Sekelompok remaja terjebak dalam permainan video misterius."],
    ["Free Guy",2021,"Action","excited","🎮","Seorang karakter dalam permainan mulai menyadari kehidupannya."],
    ["Ready Player One",2018,"Sci-Fi","excited","🕹️","Seorang remaja mengikuti kompetisi di dunia virtual."],
    ["Guardians of the Galaxy",2014,"Sci-Fi","excited","🚀","Sekelompok petualang luar angkasa bekerja sama menyelamatkan galaksi."],
    ["Thor: Ragnarok",2017,"Action","excited","⚡","Thor menghadapi petualangan baru untuk menyelamatkan Asgard."],
    ["The Avengers",2012,"Action","excited","🦸","Para pahlawan bekerja sama menghadapi ancaman besar."],
    ["Detective Pikachu",2019,"Fantasy","excited","⚡","Seorang pemuda bekerja sama dengan Pikachu untuk memecahkan misteri."],
    ["Night at the Museum",2006,"Fantasy","excited","🦖","Sebuah museum menjadi hidup ketika malam tiba."],
    ["The Lego Movie",2014,"Animation","excited","🧱","Seorang pekerja biasa terlibat dalam petualangan menyelamatkan dunia."],

    // ANXIOUS
    ["Finding Nemo",2003,"Animation","anxious","🐠","Seekor ikan badut melakukan perjalanan mencari anaknya."],
    ["The Mitchells vs. the Machines",2021,"Animation","anxious","🤖","Sebuah keluarga menghadapi kekacauan akibat teknologi."],
    ["Encanto",2021,"Animation","anxious","🏡","Keluarga Madrigal memiliki kemampuan ajaib yang berbeda-beda."],
    ["Turning Red",2022,"Animation","anxious","🐼","Seorang remaja menghadapi perubahan dalam kehidupannya."],
    ["Zootopia",2016,"Animation","anxious","🐰","Seekor kelinci polisi bekerja sama dengan rubah untuk memecahkan kasus."],
    ["Paddington",2014,"Comedy","anxious","🐻","Seekor beruang menemukan keluarga baru di London."],
    ["Winnie the Pooh",2011,"Animation","anxious","🍯","Pooh dan teman-temannya menjalani petualangan sederhana."],
    ["Moana",2016,"Animation","anxious","🌊","Moana berlayar untuk menyelamatkan pulau tempat tinggalnya."],
    ["The Peanuts Movie",2015,"Animation","anxious","🐶","Charlie Brown belajar menghadapi berbagai tantangan kecil."],
    ["Matilda",1996,"Fantasy","anxious","📚","Seorang anak cerdas menemukan kemampuan istimewa dalam dirinya."],

    // BORED
    ["Jumanji",1995,"Adventure","bored","🎲","Sebuah permainan papan membawa petualangan yang tidak terduga."],
    ["The Mask",1994,"Comedy","bored","🎭","Seorang pria menemukan topeng yang memberikan kekuatan ajaib."],
    ["Home Alone",1990,"Comedy","bored","🏠","Seorang anak harus menjaga rumah ketika keluarganya pergi."],
    ["The Croods",2013,"Animation","bored","🦴","Sebuah keluarga prasejarah mencari tempat tinggal baru."],
    ["Sonic the Hedgehog",2020,"Adventure","bored","🦔","Sonic bekerja sama dengan seorang polisi dalam petualangan seru."],
    ["The Lost City",2022,"Adventure","bored","🗺️","Seorang penulis terlibat petualangan di sebuah pulau."],
    ["Spy",2015,"Comedy","bored","🕵️","Seorang analis CIA mendapatkan misi rahasia pertamanya."],
    ["Dungeons & Dragons: Honor Among Thieves",2023,"Fantasy","bored","🐉","Sekelompok petualang menjalankan misi penuh kejutan."],
    ["Monsters, Inc.",2001,"Animation","bored","👾","Dua monster bekerja di perusahaan penghasil energi dari teriakan."],
    ["Kung Fu Panda",2008,"Animation","bored","🐼","Seekor panda belajar menjadi ahli bela diri."]
];


// ==========================================
// AMBIL MOOD TERAKHIR
// ==========================================

function getMovieMood() {
    if (typeof getLatestMood !== "function") {
        return "happy";
    }

    const latest = getLatestMood();

    if (!latest) return "happy";

    return typeof latest === "string"
        ? latest.toLowerCase()
        : String(latest.mood || "happy").toLowerCase();
}


// ==========================================
// TAMPILKAN FILM
// ==========================================

function displayMovie(movie) {
    const [title, year, genre, mood, emoji, overview] = movie;

    const poster = `
        <div class="movie-poster">
            <span>${emoji}</span>
            <h3>${title}</h3>
            <small>${year}</small>
        </div>
    `;

    const trailerLink =
        "https://www.youtube.com/results?search_query=" +
        encodeURIComponent(title + " official trailer");

    document.getElementById("movieResult").innerHTML = `
        <div class="movie-card">
            ${poster}

            <div class="movie-info">
                <span class="movie-genre">${genre}</span>

                <h2>${title}</h2>

                <p class="movie-year">Tahun: ${year}</p>

                <p>${overview}</p>

                <a href="${trailerLink}"
                   target="_blank"
                   rel="noopener noreferrer"
                   class="movie-trailer">
                   ▶ Watch Trailer
                </a>
            </div>
        </div>
    `;
}


// ==========================================
// REKOMENDASI BERDASARKAN MOOD
// ==========================================

function recommendMovies() {
    const mood = getMovieMood();

    const genreSelect = document.getElementById("movieGenre");
    const selectedGenre = genreSelect ? genreSelect.value : "all";

    let results = movies.filter(movie => {
        const sameMood = movie[3] === mood;
        const sameGenre =
            selectedGenre === "all" || movie[2] === selectedGenre;

        return sameMood && sameGenre;
    });

    if (results.length === 0) {
        results = movies.filter(movie =>
            selectedGenre === "all" || movie[2] === selectedGenre
        );
    }

    if (results.length === 0) {
        document.getElementById("movieResult").innerHTML =
            "Belum ada film untuk kategori ini. Coba genre lain!";
        return;
    }

    const randomIndex = Math.floor(Math.random() * results.length);

    displayMovie(results[randomIndex]);
}


// ==========================================
// RANDOM MOVIE DARI SEMUA KATEGORI
// ==========================================

function surpriseMovie() {
    const genreSelect = document.getElementById("movieGenre");
    const selectedGenre = genreSelect ? genreSelect.value : "all";

    let results = movies.filter(movie =>
        selectedGenre === "all" || movie[2] === selectedGenre
    );

    const randomIndex = Math.floor(Math.random() * results.length);

    displayMovie(results[randomIndex]);
}