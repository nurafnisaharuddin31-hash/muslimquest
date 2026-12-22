// ===================================
// MUSLIMQUEST - XP SYSTEM
// ===================================

// Data aktivitas dan hadiah XP
const activities = [
    { name: "Belajar Islam", xp: 40 },
    { name: "Kuis Islami", xp: 30 },
    { name: "Tantangan", xp: 30 }
];

/* SISTEM TPI POINT - TERPISAH DARI XP */
const TPI_REWARD_PER_ACTIVITY = 10;
let totalTpiPoints = Number(localStorage.getItem("muslimQuestTpiPoints")) || 0;
let claimedTpiRewards = JSON.parse(
    localStorage.getItem("muslimQuestTpiClaimed") || "[]"
);

function updateTpiDisplay() {
    const display = document.getElementById("tpi-point-total");
    if (display) display.textContent = totalTpiPoints;
}

function awardTpiPoints(activityKey) {
    if (claimedTpiRewards.includes(activityKey)) return false;

    claimedTpiRewards.push(activityKey);
    totalTpiPoints += TPI_REWARD_PER_ACTIVITY;
    localStorage.setItem("muslimQuestTpiPoints", String(totalTpiPoints));
    localStorage.setItem("muslimQuestTpiClaimed", JSON.stringify(claimedTpiRewards));
    updateTpiDisplay();

    alert("Selamat! Kamu mendapatkan " + TPI_REWARD_PER_ACTIVITY + " TPI Point (Tantangan dan Pencapaian Islami).");
    return true;
}


// Mengambil data dari penyimpanan browser
let totalXP = Number(localStorage.getItem("muslimQuestXP")) || 0;

let completedActivities = JSON.parse(
    localStorage.getItem("muslimQuestCompleted") || "[]"
);

/*
 * Status pada kartu hanya berlaku selama tab/sesi ini terbuka.
 * Saat halaman di-refresh, array ini kembali kosong sehingga label
 * kembali ke "Mulai Belajar" tanpa menghapus XP/TPI atau riwayat hadiah.
 */
let sessionCompletedActivities = [];


// ===================================
// UPDATE TAMPILAN
// ===================================

function updateDashboard() {
    updateTpiDisplay();

    // XP adalah akumulasi pengalaman tanpa level atau batas maksimum.
    const totalXpDisplay = document.getElementById("total-xp-value");
    if (totalXpDisplay) totalXpDisplay.textContent = totalXP + " XP";

    const profileDescription = document.querySelector(".user-profile span");
    if (profileDescription) profileDescription.textContent = "Pembelajar MuslimQuest";

    const xpDescription = document.querySelector(".progress-card p");
    if (xpDescription) {
        xpDescription.textContent =
            "XP akan terus bertambah setiap kali kamu menyelesaikan aktivitas belajar baru.";
    }

    const initialActivityLabels = [
        "Mulai Belajar →",
        "Mulai Kuis →",
        "Lihat Tantangan →"
    ];
    document.querySelectorAll(".card-link").forEach((link, index) => {
        link.textContent = sessionCompletedActivities.includes(index)
            ? "✓ Selesai"
            : (initialActivityLabels[index] || "Mulai →");
    });
}


// ===================================
// MEMBERIKAN XP
// ===================================

function completeActivity(index) {
    const activity = activities[index];
    if (!activity) return;

    const tpiKey = index === 0 ? "learning" :
                   index === 2 ? "challenge-v2" : "activity-" + index;
    awardTpiPoints(tpiKey);

    if (completedActivities.includes(index)) {
        alert("Aktivitas ini sudah kamu selesaikan. XP tidak ditambahkan lagi.");
        return;
    }

    totalXP += activity.xp;
    completedActivities.push(index);
    if (!sessionCompletedActivities.includes(index)) {
        sessionCompletedActivities.push(index);
    }
    localStorage.setItem("muslimQuestXP", totalXP);
    localStorage.setItem("muslimQuestCompleted", JSON.stringify(completedActivities));
    updateDashboard();

    alert("Hebat! Kamu menyelesaikan " + activity.name +
          "\\nKamu mendapatkan " + activity.xp + " XP!");
}


// ===================================
// HUBUNGKAN TOMBOL AKTIVITAS
// ===================================

document.querySelectorAll(".card-link").forEach((link, index) => {

   if (link.id === "start-quiz" ||
    link.id === "open-learning" ||
    link.id === "open-challenges")
return;

   link.addEventListener("click",
    function(event) {
            event.preventDefault();
            completeActivity(index)

    });
});

// Tampilkan data saat halaman dibuka
updateDashboard();
updateTpiDisplay();

// ======================================
// MUSLIMQUEST - SISTEM KUIS ISLAMI
// ======================================

const quizQuestions = [
{question:"Apa dua sumber utama ajaran Islam?",options:["Al-Qur'an dan Sunah","Sejarah dan budaya","Pendapat pribadi dan kebiasaan","Puisi dan cerita"],answer:0,explanation:"Al-Qur'an adalah wahyu Allah, sedangkan Sunah menjelaskan tuntunan Nabi Muhammad SAW."},
{question:"Berapa jumlah rukun Islam?",options:["Empat","Lima","Enam","Tujuh"],answer:1,explanation:"Rukun Islam berjumlah lima: syahadat, salat, zakat, puasa Ramadan, dan haji bagi yang mampu."},
{question:"Manakah yang termasuk rukun iman keenam?",options:["Iman kepada kitab","Iman kepada rasul","Iman kepada hari akhir","Iman kepada qada dan qadar"],answer:3,explanation:"Rukun iman keenam adalah beriman kepada qada dan qadar. Keyakinan ini tidak menghapus kewajiban untuk berusaha."},
{question:"Apa arti thaharah dalam pembelajaran fikih?",options:["Bersuci","Berdagang","Berpuasa","Bersedekah"],answer:0,explanation:"Thaharah berarti bersuci, termasuk pembahasan menghilangkan hadas dan membersihkan najis."},
{question:"Dalam urutan wudu yang umum diajarkan, setelah membasuh wajah dilanjutkan dengan ...",options:["Membasuh tangan sampai siku","Membasuh kaki","Salam","Tayamum"],answer:0,explanation:"Dalam urutan wudu yang umum diajarkan, setelah wajah kedua tangan dibasuh sampai siku."},
{question:"Berapa kali salat fardu dilaksanakan dalam sehari semalam?",options:["Tiga","Empat","Lima","Enam"],answer:2,explanation:"Salat fardu lima waktu adalah Subuh, Zuhur, Asar, Magrib, dan Isya."},
{question:"Berapa jumlah rakaat salat Magrib?",options:["Dua","Tiga","Empat","Lima"],answer:1,explanation:"Salat Magrib terdiri atas tiga rakaat."},
{question:"Salat Subuh terdiri atas ... rakaat.",options:["Dua","Tiga","Empat","Lima"],answer:0,explanation:"Salat Subuh terdiri atas dua rakaat."},
{question:"Al-Qur'an diturunkan kepada Nabi Muhammad SAW melalui perantaraan ...",options:["Malaikat Mikail","Malaikat Israfil","Malaikat Jibril","Malaikat Malik"],answer:2,explanation:"Malaikat Jibril menyampaikan wahyu Allah kepada Nabi Muhammad SAW."},
{question:"Apa yang dimaksud hadis secara umum?",options:["Riwayat tentang Nabi Muhammad SAW","Pendapat semua orang","Catatan perdagangan","Kisah kerajaan saja"],answer:0,explanation:"Hadis memuat riwayat perkataan, perbuatan, persetujuan, atau sifat Nabi Muhammad SAW."},
{question:"Puasa Ramadan dimulai sejak ...",options:["Matahari terbit","Terbit fajar hingga matahari terbenam","Tengah hari","Setelah salat Zuhur"],answer:1,explanation:"Puasa Ramadan dilakukan sejak terbit fajar hingga matahari terbenam dengan memenuhi ketentuannya."},
{question:"QS. Al-Baqarah ayat 183 menjelaskan kewajiban ...",options:["Haji","Puasa","Jual beli","Pernikahan"],answer:1,explanation:"QS. Al-Baqarah [2]: 183 menjelaskan kewajiban puasa bagi orang beriman agar bertakwa."},
{question:"Zakat diberikan kepada ...",options:["Siapa saja tanpa aturan","Golongan yang berhak menerimanya","Hanya orang kaya","Hanya keluarga sendiri"],answer:1,explanation:"Zakat disalurkan kepada golongan yang berhak sesuai ketentuan syariat."},
{question:"Ibadah mengelilingi Ka'bah sebanyak tujuh putaran disebut ...",options:["Tawaf","Sa'i","Wukuf","Tahallul"],answer:0,explanation:"Tawaf adalah mengelilingi Ka'bah sebanyak tujuh putaran."},
{question:"Haji diwajibkan bagi muslim yang ...",options:["Memiliki kendaraan","Mampu dan memenuhi syarat","Sudah lanjut usia saja","Tinggal di Makkah saja"],answer:1,explanation:"Haji wajib sekali seumur hidup bagi muslim yang memenuhi syarat dan mampu."},
{question:"Apa contoh perilaku amanah di sekolah?",options:["Menjaga barang titipan teman","Menyalin jawaban teman","Menyembunyikan barang kelas","Berbohong kepada guru"],answer:0,explanation:"Amanah berarti dapat dipercaya, termasuk menjaga titipan dan menjalankan tanggung jawab."},
{question:"Ketika berbeda pendapat dengan teman, sikap yang tepat adalah ...",options:["Mengejek","Memaksakan pendapat","Mendengarkan dan berbicara santun","Menyebarkan rahasianya"],answer:2,explanation:"Menghargai perbedaan, mendengarkan, dan menyampaikan alasan dengan santun adalah akhlak terpuji."},
{question:"Nabi Muhammad SAW berhijrah dari Makkah ke ...",options:["Mesir","Madinah","Yaman","Syam"],answer:1,explanation:"Nabi Muhammad SAW dan kaum muslimin berhijrah dari Makkah ke Madinah pada tahun 622 M."},
{question:"Siapakah khalifah pertama setelah wafatnya Nabi Muhammad SAW?",options:["Umar bin Khattab","Utsman bin Affan","Ali bin Abi Talib","Abu Bakar ash-Shiddiq"],answer:3,explanation:"Abu Bakar ash-Shiddiq adalah khalifah pertama dalam periode Khulafaur Rasyidin."},
{question:"Apa sikap yang tepat sebelum membagikan berita di media sosial?",options:["Langsung sebarkan","Periksa kebenaran dan sumbernya","Tambahkan cerita sendiri","Sebarkan agar cepat viral"],answer:1,explanation:"Memeriksa kebenaran informasi merupakan bentuk tanggung jawab dan menghindari penyebaran kabar keliru."}
];

// Tampilan kuis
const quizStyle = document.createElement("style");

quizStyle.textContent = `
.quiz-overlay {
    position: fixed;
    inset: 0;
    z-index: 9999;
    background: rgba(12, 25, 23, .72);
    display: flex;
    justify-content: center;
    align-items: center;
    padding: 20px;
}
.quiz-panel {
    background: #fff;
    width: 100%;
    max-width: 560px;
    border-radius: 14px;
    padding: 28px;
    max-height: 90vh;
    overflow-y: auto;
    color: #203b35;
    font-family: Arial, sans-serif;
}
.quiz-top {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-bottom: 24px;
}
.quiz-close {
    border: 0;
    background: #edf2ef;
    padding: 9px 13px;
    border-radius: 7px;
    cursor: pointer;
}
.quiz-progress {
    height: 5px;
    background: #e8eeeb;
    border-radius: 10px;
    margin-bottom: 25px;
    overflow: hidden;
}
.quiz-progress-fill {
    height: 100%;
    background: #28765e;
    transition: width .25s ease;
}
.quiz-question {
    font-size: 21px;
    line-height: 1.5;
    margin: 18px 0;
}
.quiz-option {
    width: 100%;
    text-align: left;
    padding: 14px;
    margin: 7px 0;
    border: 1px solid #dce5e0;
    background: white;
    border-radius: 8px;
    color: #203b35;
    cursor: pointer;
    font-size: 15px;
}
.quiz-option:hover:not(:disabled) {
    border-color: #28765e;
    background: #f2f7f4;
}
.quiz-option.correct {
    background: #e8f4ec;
    border-color: #39835b;
}
.quiz-option.wrong {
    background: #fbeeee;
    border-color: #bd5a5a;
}
.quiz-feedback {
    padding: 13px;
    margin-top: 15px;
    background: #f2f5f3;
    border-radius: 8px;
    line-height: 1.6;
}
.quiz-next {
    width: 100%;
    margin-top: 18px;
    padding: 14px;
    border: 0;
    border-radius: 8px;
    background: #205b49;
    color: white;
    font-weight: bold;
    cursor: pointer;
}
.quiz-result {
    text-align: center;
    padding: 20px 5px;
}
.quiz-score {
    font-size: 48px;
    font-weight: bold;
    margin: 20px 0;
    color: #205b49;
}
`;

document.head.appendChild(quizStyle);

// Buat wadah kuis
const quizOverlay = document.createElement("div");
quizOverlay.className = "quiz-overlay";
quizOverlay.style.display = "none";

quizOverlay.innerHTML = `
    <div class="quiz-panel">
        <div class="quiz-top">
            <strong>MuslimQuest / Kuis Islami</strong>
            <button class="quiz-close">Tutup ×</button>
        </div>
        <div id="quiz-content"></div>
    </div>
`;

document.body.appendChild(quizOverlay);

let quizIndex = 0;
let quizScore = 0;
let quizAnswered = false;

const quizContent = quizOverlay.querySelector("#quiz-content");

function startQuiz() {
    quizIndex = 0;
    quizScore = 0;
    quizAnswered = false;

    quizOverlay.style.display = "flex";
    showQuizQuestion();
}

function showQuizQuestion() {
    const q = quizQuestions[quizIndex];

    quizContent.innerHTML = `
        <div class="quiz-stage">
            <div class="quiz-stage-copy">
                <span class="quiz-kicker">ARENA PENGETAHUAN</span>
                <strong>Uji wawasan Islami</strong>
            </div>
            <div class="quiz-count"><span>${String(quizIndex + 1).padStart(2, "0")}</span><i>/ ${String(quizQuestions.length).padStart(2, "0")}</i></div>
        </div>

        <div class="quiz-progress-track">
            <div class="quiz-progress-fill"
                style="width:${((quizIndex + 1) / quizQuestions.length) * 100}%">
            </div>
        </div>

        <div class="quiz-question-card">
            <span class="quiz-question-label">PERTANYAAN ${quizIndex + 1}</span>
            <h2 class="quiz-question">${q.question}</h2>
            <p class="quiz-prompt-hint">Pilih satu jawaban yang paling tepat.</p>
        </div>

        <div class="quiz-answer-heading"><span>PILIHAN JAWABAN</span><small>Ketuk satu pilihan</small></div>
        <div id="quiz-options">
            ${q.options.map((option, i) => `
                <button class="quiz-option" data-answer="${i}">
                    <span class="quiz-option-letter">${String.fromCharCode(65 + i)}</span>
                    <span class="quiz-option-text">${option}</span>
                    <span class="quiz-option-mark" aria-hidden="true">›</span>
                </button>
            `).join("")}
        </div>

        <div id="quiz-feedback"></div>
    `;

    quizContent.querySelectorAll(".quiz-option").forEach(button => {
        button.addEventListener("click", () => {
            checkQuizAnswer(Number(button.dataset.answer));
        });
    });
}

function checkQuizAnswer(selected) {
    if (quizAnswered) return;

    quizAnswered = true;

    const q = quizQuestions[quizIndex];
    const buttons = quizContent.querySelectorAll(".quiz-option");

    buttons.forEach((button, i) => {
        button.disabled = true;

        if (i === q.answer) {
            button.classList.add("correct");
        }

        if (i === selected && selected !== q.answer) {
            button.classList.add("wrong");
        }
    });

    const isCorrect = selected === q.answer;
    let questionXpMessage = "";

    if (isCorrect) {
        quizScore++;
        const questionKey = "muslimQuestQuizQuestionXP_" + quizQuestions.indexOf(q);
        if (localStorage.getItem(questionKey) !== "true") {
            totalXP += 5;
            localStorage.setItem("muslimQuestXP", String(totalXP));
            localStorage.setItem(questionKey, "true");
            updateDashboard();
            questionXpMessage = "<p><strong>+5 XP</strong> untuk jawaban benar!</p>";
        } else {
            questionXpMessage = "<p>XP untuk soal ini sudah pernah diperoleh.</p>";
        }
    }

    quizContent.querySelector("#quiz-feedback").innerHTML = `
        <div class="quiz-feedback">
            <strong>${isCorrect ? "Benar!" : "Belum tepat."}</strong>
            <p>${q.explanation}</p>
            ${questionXpMessage}
        </div>

        <button class="quiz-next">
            ${quizIndex === quizQuestions.length - 1
                ? "Lihat hasil"
                : "Pertanyaan berikutnya →"}
        </button>
    `;

    quizContent.querySelector(".quiz-next").addEventListener("click", () => {
        quizIndex++;
        quizAnswered = false;

        if (quizIndex < quizQuestions.length) {
            showQuizQuestion();
        } else {
            finishQuiz();
        }
    });
}

function finishQuiz() {
    awardTpiPoints("quiz");

    const xpReward = quizScore * 5;
    const message = "XP diberikan langsung untuk setiap jawaban benar yang belum pernah diklaim. Potensi hadiah sesi ini: " + xpReward + " XP.";

    quizContent.innerHTML = `
        <div class="quiz-result">
            <p>HASIL KUIS ISLAMI</p>
            <div class="quiz-score">
                ${Math.round((quizScore / quizQuestions.length) * 100)}/100
            </div>
            <h2>
                ${quizScore >= 8 ? "Luar biasa!" :
                  quizScore >= 5 ? "Terus belajar!" :
                  "Jangan menyerah!"}
            </h2>
            <p>Jawaban benar: ${quizScore} dari ${quizQuestions.length} soal.</p>
            <p>${message}</p>
            <button class="quiz-next" id="quiz-finish">
                Kembali ke Dashboard
            </button>
        </div>
    `;

    quizContent.querySelector("#quiz-finish").addEventListener("click", () => {
        quizOverlay.style.display = "none";
    });
}

// Tombol buka dan tutup kuis
document.getElementById("start-quiz").addEventListener("click", event => {
    event.preventDefault();
    startQuiz();
});

quizOverlay.querySelector(" .quiz-close").addEventListener("click",
    function() {
        quizOverlay.style.display =
        "none";
});

// HUBUNGKAN KARTU BELAJAR ISLAM
const learningCard = document.getElementById("learning-card");
const openLearningButton = document.getElementById("open-learning");
const learningModal = document.getElementById("learning-modal");

function openLearningModal(event) {
    if (event) {
        event.preventDefault();
    }

    const modal = document.getElementById("learning-modal");

    if (!modal) {
        console.error("Learning modal tidak ditemukan!");
        return;
    }

    modal.style.setProperty("display", "flex", "important");
    modal.style.setProperty("visibility", "visible", "important");
    modal.style.setProperty("opacity", "1", "important");

    renderLearningLesson();
    console.log("Ruang Belajar Islam berhasil dibuka!");
}

if (learningCard) {
    learningCard.addEventListener("click", openLearningModal);
}

if (openLearningButton) {
    openLearningButton.addEventListener("click", openLearningModal);
}

const closeLearningButton = document.getElementById("close-learning");
if (closeLearningButton && learningModal) {
    closeLearningButton.addEventListener("click", function() {
        learningModal.style.display = "none";
    });
}

// ======================================
// NAVIGASI RUANG BELAJAR ISLAM
// ======================================

// ======================================
// MUSLIMQUEST - TANTANGAN HARIAN
// ======================================
const challengeModal = document.getElementById("challenge-modal");
const openChallengesButton = document.getElementById("open-challenges");
const closeChallengesButton = document.getElementById("close-challenges");
const challengeChecks = document.querySelectorAll(".challenge-check");
const challengeStatus = document.getElementById("challenge-status");
const completeChallengesButton = document.getElementById("complete-challenges");

function completeChallengeRewards() {
    const xpAlreadyClaimed =
        localStorage.getItem("muslimQuestChallengeXPClaimed") === "true";

    // TPI dan XP diperiksa secara terpisah.
    awardTpiPoints("challenge-v2");

    if (!xpAlreadyClaimed) {
        const challengeXp = activities[2].xp;
        totalXP += challengeXp;

        localStorage.setItem("muslimQuestXP", String(totalXP));
        localStorage.setItem("muslimQuestChallengeXPClaimed", "true");

        // Sinkronkan status aktivitas lama tanpa menghalangi hadiah XP tantangan.
        if (!completedActivities.includes(2)) {
            completedActivities.push(2);
            localStorage.setItem(
                "muslimQuestCompleted",
                JSON.stringify(completedActivities)
            );
        }
        if (!sessionCompletedActivities.includes(2)) {
            sessionCompletedActivities.push(2);
        }

        updateDashboard();
        alert("Hebat! Tantangan selesai. Kamu mendapatkan " + challengeXp + " XP.");
    } else {
        alert("Hadiah XP untuk tantangan ini sudah pernah kamu peroleh.");
    }
}

function updateChallengeProgress() {
    const completedCount = document.querySelectorAll(".challenge-check:checked").length;
    if (challengeStatus) {
        challengeStatus.textContent = completedCount + " dari " + challengeChecks.length + " kegiatan selesai.";
    }
    if (completeChallengesButton) {
        completeChallengesButton.disabled = completedCount !== challengeChecks.length;
    }
}

if (openChallengesButton && challengeModal) {
    openChallengesButton.addEventListener("click", function(event) {
        event.preventDefault();
        challengeModal.style.display = "flex";
        updateChallengeProgress();
    });
}

if (closeChallengesButton && challengeModal) {
    closeChallengesButton.addEventListener("click", function() {
        challengeModal.style.display = "none";
    });
}

challengeChecks.forEach(function(check) {
    check.addEventListener("change", updateChallengeProgress);
});

if (completeChallengesButton) {
    completeChallengesButton.addEventListener("click", function() {
        if (document.querySelectorAll(".challenge-check:checked").length !== challengeChecks.length) {
            return;
        }

        completeChallengeRewards();
        challengeChecks.forEach(function(check) {
            check.disabled = true;
        });
        completeChallengesButton.disabled = true;
        completeChallengesButton.textContent = "Tantangan Selesai";
        updateChallengeProgress();
    });
}

// Setiap refresh, tantangan dapat dibuka dan dicentang kembali.
// Catatan klaim XP/TPI tetap tersimpan sehingga hadiah tidak bisa diperoleh dua kali.
challengeChecks.forEach(function(check) {
    check.checked = false;
    check.disabled = false;
});
if (completeChallengesButton) {
    completeChallengesButton.disabled = true;
    completeChallengesButton.textContent = "Selesaikan Tantangan";
}
updateChallengeProgress();

const learningLessons = [
{
title:"Bab 1 — Mengenal Islam",
content: `
<h3>Bab 1 — Mengenal Islam</h3>
<p><strong>Tujuan pembelajaran:</strong> Setelah mempelajari bab ini, kamu dapat menjelaskan pengertian Islam, mengenali sumber ajarannya, dan memberi contoh perilaku seorang muslim.</p>
<h4>1. Apa itu Islam?</h4>
<p>Islam adalah agama yang mengajarkan manusia untuk menyembah Allah Yang Maha Esa dan menjalani kehidupan sesuai petunjuk-Nya. Kata Islam berkaitan dengan makna berserah diri dan taat kepada Allah. Seorang muslim berusaha menjalankan ajaran agama melalui keyakinan, ibadah, dan akhlak yang baik.</p>
<p>Islam tidak hanya mengatur hubungan manusia dengan Allah, tetapi juga mengajarkan tanggung jawab kepada sesama manusia, hewan, dan lingkungan.</p>
<h4>2. Dua sumber utama ajaran Islam</h4>
<ul><li><strong>Al-Qur'an:</strong> wahyu Allah yang diturunkan kepada Nabi Muhammad SAW sebagai petunjuk bagi manusia. Salah satu penjelasannya terdapat dalam QS. Al-Baqarah [2]: 2.</li><li><strong>Sunah/Hadis:</strong> keterangan tentang perkataan, perbuatan, persetujuan, dan sifat Nabi Muhammad SAW yang menjadi pedoman dalam memahami dan menjalankan ajaran Islam.</li></ul>
<h4>3. Islam dalam kehidupan sehari-hari</h4>
<p>Contoh penerapannya ialah berkata jujur, menepati janji, belajar dengan sungguh-sungguh, menghormati orang tua dan guru, menjaga kebersihan, serta membantu orang yang membutuhkan.</p>
<div class="lesson-note"><strong>Contoh:</strong> Ketika menemukan uang di kelas, seorang siswa yang berakhlak baik berusaha mengembalikannya kepada pemilik atau menyerahkannya kepada guru.</div>
<h4>4. Istilah penting</h4><p><strong>Muslim:</strong> orang yang memeluk agama Islam. <strong>Iman:</strong> keyakinan yang diyakini dalam hati. <strong>Ibadah:</strong> bentuk penghambaan dan ketaatan kepada Allah.</p>
<h4>Rangkuman</h4><p>Islam mengajarkan tauhid, ibadah, dan akhlak. Al-Qur'an dan Sunah menjadi sumber utama pedoman hidup seorang muslim.</p>
<details class="lesson-review"><summary>Latihan pemahaman Bab 1</summary><p><strong>1.</strong> Sebutkan dua sumber utama ajaran Islam.</p><p><strong>Jawaban:</strong> Al-Qur'an dan Sunah/Hadis.</p><p><strong>2.</strong> Berikan satu contoh penerapan ajaran Islam di sekolah.</p><p><strong>Contoh jawaban:</strong> Jujur saat mengerjakan tugas dan tidak menyontek.</p></details>
`
},
{
title:"Bab 2 — Rukun Islam",
content: `
<h3>Bab 2 — Rukun Islam</h3>
<p><strong>Tujuan pembelajaran:</strong> Menyebutkan lima rukun Islam, menjelaskan makna dasarnya, dan menghubungkannya dengan kegiatan sehari-hari.</p>
<h4>1. Pengertian</h4><p>Rukun Islam adalah lima dasar utama dalam praktik keberagamaan seorang muslim. Dasar ini dijelaskan dalam hadis tentang Islam yang diriwayatkan oleh Imam al-Bukhari dan Muslim.</p>
<h4>2. Lima rukun Islam</h4>
<ol><li><strong>Syahadat:</strong> bersaksi bahwa tidak ada Tuhan yang berhak disembah selain Allah dan Muhammad adalah utusan Allah. Syahadat menjadi pernyataan keimanan seorang muslim.</li><li><strong>Salat:</strong> ibadah wajib yang dilaksanakan lima kali sehari semalam pada waktu yang telah ditentukan.</li><li><strong>Zakat:</strong> mengeluarkan sebagian harta tertentu apabila syarat dan ketentuannya terpenuhi, untuk diberikan kepada golongan yang berhak.</li><li><strong>Puasa Ramadan:</strong> menahan diri dari hal-hal yang membatalkan puasa sejak terbit fajar hingga matahari terbenam, disertai niat dan memenuhi ketentuan puasa.</li><li><strong>Haji:</strong> ibadah ke Baitullah pada waktu tertentu. Haji wajib sekali seumur hidup bagi muslim yang memenuhi syarat dan mampu.</li></ol>
<h4>3. Mengapa rukun Islam penting?</h4><p>Rukun Islam membimbing seorang muslim untuk menjaga hubungan dengan Allah, melatih disiplin, berbagi dengan sesama, mengendalikan diri, dan membangun persaudaraan umat.</p>
<div class="lesson-note"><strong>Contoh:</strong> Membiasakan salat tepat waktu melatih disiplin. Membayar zakat dan bersedekah menumbuhkan kepedulian terhadap orang yang membutuhkan.</div>
<h4>Rangkuman</h4><p>Lima rukun Islam adalah syahadat, salat, zakat, puasa Ramadan, dan haji bagi yang mampu. Masing-masing memiliki ketentuan yang dipelajari lebih lanjut dalam fikih.</p>
<details class="lesson-review"><summary>Latihan pemahaman Bab 2</summary><p><strong>1.</strong> Apa rukun Islam yang berkaitan dengan menahan diri pada bulan Ramadan?</p><p><strong>Jawaban:</strong> Puasa Ramadan.</p><p><strong>2.</strong> Apakah haji diwajibkan kepada setiap muslim tanpa melihat kemampuan?</p><p><strong>Jawaban:</strong> Tidak. Haji diwajibkan bagi yang memenuhi syarat dan mampu.</p></details>
`
},
{
title:"Bab 3 — Rukun Iman",
content: `
<h3>Bab 3 — Rukun Iman</h3>
<p><strong>Tujuan pembelajaran:</strong> Menyebutkan enam rukun iman dan menjelaskan contoh pengaruh keimanan terhadap perilaku.</p>
<h4>1. Pengertian iman</h4><p>Iman berarti membenarkan dan meyakini ajaran Allah. Dalam pembelajaran dasar, rukun iman dikenal berjumlah enam. Keimanan tidak cukup hanya diucapkan, tetapi diharapkan tercermin dalam sikap dan perbuatan.</p>
<h4>2. Enam rukun iman</h4>
<ol><li><strong>Iman kepada Allah:</strong> meyakini Allah Maha Esa, Pencipta, dan Pengatur alam semesta.</li><li><strong>Iman kepada malaikat:</strong> meyakini malaikat sebagai makhluk Allah yang taat dan menjalankan tugas-Nya.</li><li><strong>Iman kepada kitab-kitab Allah:</strong> meyakini kitab-kitab yang diturunkan Allah sebagai petunjuk, termasuk Al-Qur'an.</li><li><strong>Iman kepada rasul:</strong> meyakini para rasul sebagai utusan Allah yang menyampaikan wahyu dan teladan kebaikan.</li><li><strong>Iman kepada hari akhir:</strong> meyakini kehidupan setelah dunia berakhir dan adanya pertanggungjawaban atas amal.</li><li><strong>Iman kepada qada dan qadar:</strong> meyakini ketetapan Allah, sambil tetap berusaha, berdoa, dan bertanggung jawab atas pilihan.</li></ol>
<h4>3. Pengaruh iman terhadap perilaku</h4><p>Keyakinan bahwa Allah mengetahui segala sesuatu dapat mendorong seseorang jujur meskipun tidak diawasi. Iman kepada hari akhir mengingatkan manusia untuk mempertimbangkan akibat perbuatannya. Iman kepada qada dan qadar mengajarkan ikhtiar, doa, dan tawakal, bukan bermalas-malasan.</p>
<div class="lesson-note"><strong>Contoh:</strong> Seorang siswa sudah belajar sungguh-sungguh untuk ujian. Setelah berusaha dan berdoa, ia menerima hasil dengan lapang dada serta memperbaiki cara belajarnya.</div>
<h4>Rangkuman</h4><p>Enam rukun iman meliputi iman kepada Allah, malaikat, kitab, rasul, hari akhir, serta qada dan qadar.</p>
<details class="lesson-review"><summary>Latihan pemahaman Bab 3</summary><p><strong>1.</strong> Rukun iman yang keempat adalah?</p><p><strong>Jawaban:</strong> Iman kepada rasul-rasul Allah.</p><p><strong>2.</strong> Apakah iman kepada qada dan qadar berarti manusia tidak perlu berusaha?</p><p><strong>Jawaban:</strong> Tidak. Manusia tetap diperintahkan berikhtiar, berdoa, dan bertanggung jawab.</p></details>
`
},
{
title:"Bab 4 — Bersuci (Thaharah)",
content: `
<h3>Bab 4 — Bersuci (Thaharah)</h3>
<p><strong>Tujuan pembelajaran:</strong> Menjelaskan makna bersuci, membedakan hadas dan najis secara sederhana, serta mengenali cara bersuci.</p>
<h4>1. Pengertian thaharah</h4><p>Thaharah berarti bersuci. Dalam fikih, pembahasan bersuci mencakup menghilangkan hadas dan membersihkan najis. Bersuci menjadi salah satu persiapan penting untuk ibadah tertentu, seperti salat.</p>
<h4>2. Hadas dan najis</h4><p><strong>Hadas</strong> adalah keadaan tidak suci secara hukum yang dihilangkan dengan wudu, mandi wajib, atau tayamum sesuai sebab dan ketentuannya. <strong>Najis</strong> adalah benda kotor tertentu menurut hukum fikih yang harus dibersihkan dari badan, pakaian, atau tempat untuk keperluan ibadah.</p>
<h4>3. Wudu</h4><p>Wudu dilakukan menggunakan air suci dan menyucikan. Dalam pembelajaran fikih yang umum di Indonesia berdasarkan mazhab Syafi'i, rukun wudu meliputi niat, membasuh wajah, membasuh kedua tangan sampai siku, mengusap sebagian kepala, membasuh kedua kaki sampai mata kaki, dan tertib. Guru dapat menjelaskan rincian serta praktiknya secara langsung.</p>
<h4>4. Mandi wajib dan tayamum</h4><p><strong>Mandi wajib</strong> dilakukan untuk menghilangkan hadas besar dengan meratakan air ke seluruh tubuh disertai niat sesuai ketentuan. <strong>Tayamum</strong> adalah bersuci menggunakan debu yang suci sebagai pengganti wudu atau mandi wajib dalam keadaan tertentu yang dibenarkan syariat, misalnya tidak ada air atau tidak dapat menggunakan air karena alasan yang sah.</p>
<h4>5. Menjaga kebersihan</h4><p>Menjaga kebersihan badan, pakaian, tempat belajar, dan lingkungan merupakan kebiasaan baik. Kebersihan umum tidak boleh disamakan begitu saja dengan seluruh ketentuan bersuci dalam fikih; keduanya saling berkaitan tetapi memiliki pembahasan masing-masing.</p>
<div class="lesson-note"><strong>Contoh:</strong> Sebelum salat, periksa apakah badan, pakaian, dan tempat salat bersih dari najis serta lakukan wudu sesuai tuntunan.</div>
<h4>Rangkuman</h4><p>Thaharah mencakup bersuci dari hadas dan najis. Cara bersuci antara lain wudu, mandi wajib, dan tayamum sesuai sebab dan ketentuannya.</p>
<details class="lesson-review"><summary>Latihan pemahaman Bab 4</summary><p><strong>1.</strong> Apa perbedaan sederhana antara hadas dan najis?</p><p><strong>Jawaban:</strong> Hadas adalah keadaan tidak suci secara hukum, sedangkan najis adalah benda kotor tertentu menurut hukum fikih.</p><p><strong>2.</strong> Kapan tayamum dapat dilakukan?</p><p><strong>Jawaban:</strong> Ketika ada alasan yang dibenarkan syariat, misalnya tidak tersedia air atau tidak dapat menggunakan air.</p></details>
`
},
{
title:"Bab 5 — Mengenal Salat",
content: `
<h3>Bab 5 — Mengenal Salat</h3>
<p><strong>Tujuan pembelajaran:</strong> Menyebutkan salat fardu, waktu dan jumlah rakaatnya, serta menjelaskan persiapan dan nilai salat.</p>
<h4>1. Pengertian dan kedudukan salat</h4><p>Salat adalah ibadah yang terdiri atas perkataan dan gerakan tertentu, dimulai dengan takbiratul ihram dan diakhiri dengan salam, dengan memenuhi syarat dan rukunnya. Salat fardu lima waktu merupakan kewajiban setiap muslim yang memenuhi ketentuan.</p>
<h4>2. Lima salat fardu</h4>
<ul><li><strong>Subuh:</strong> 2 rakaat.</li><li><strong>Zuhur:</strong> 4 rakaat.</li><li><strong>Asar:</strong> 4 rakaat.</li><li><strong>Magrib:</strong> 3 rakaat.</li><li><strong>Isya:</strong> 4 rakaat.</li></ul>
<h4>3. Persiapan salat</h4><p>Di antaranya mengetahui masuknya waktu, suci dari hadas, badan dan pakaian bersih dari najis, menutup aurat, menghadap kiblat, serta berniat. Rincian syarat dan rukun dipelajari sesuai tuntunan fikih.</p>
<h4>4. Gerakan utama</h4><p>Gerakan salat yang dipelajari meliputi berdiri bagi yang mampu, takbiratul ihram, membaca Al-Fatihah, rukuk, iktidal, sujud, duduk di antara dua sujud, tasyahud, dan salam. Urutan serta bacaan harus dipelajari melalui contoh guru atau pembimbing agar praktiknya tepat.</p>
<h4>5. Nilai pendidikan salat</h4><p>Salat melatih disiplin waktu, kebersihan, ketenangan, kerendahan hati, dan kesadaran untuk mengingat Allah. Nilai tersebut seharusnya terlihat dalam perilaku sehari-hari.</p>
<div class="lesson-note"><strong>Contoh:</strong> Siswa yang menjaga salat berlatih mengatur waktu belajar dan istirahat agar kewajiban ibadah tetap terlaksana.</div>
<h4>Rangkuman</h4><p>Salat fardu dilaksanakan lima kali sehari: Subuh, Zuhur, Asar, Magrib, dan Isya dengan jumlah rakaat 2, 4, 4, 3, dan 4.</p>
<details class="lesson-review"><summary>Latihan pemahaman Bab 5</summary><p><strong>1.</strong> Berapa rakaat salat Magrib?</p><p><strong>Jawaban:</strong> Tiga rakaat.</p><p><strong>2.</strong> Sebutkan dua persiapan sebelum salat.</p><p><strong>Jawaban:</strong> Contohnya berwudu dan memastikan pakaian serta tempat salat bersih dari najis.</p></details>
`
},
{
title:"Bab 6 — Al-Qur'an dan Hadis",
content: `
<h3>Bab 6 — Al-Qur'an dan Hadis</h3>
<p><strong>Tujuan pembelajaran:</strong> Menjelaskan pengertian Al-Qur'an dan hadis, mengenali fungsi keduanya, serta menerapkan adab membaca Al-Qur'an.</p>
<h4>1. Al-Qur'an</h4><p>Al-Qur'an adalah kalam Allah yang diturunkan kepada Nabi Muhammad SAW melalui Malaikat Jibril, disampaikan secara berangsur-angsur, dan menjadi petunjuk bagi manusia. Al-Qur'an berbahasa Arab, dimulai dengan Surah Al-Fatihah dan diakhiri Surah An-Nas.</p>
<h4>2. Hadis dan Sunah</h4><p>Hadis adalah riwayat tentang perkataan, perbuatan, persetujuan, atau sifat Nabi Muhammad SAW. Hadis membantu umat Islam memahami contoh penerapan ajaran. Dalam mempelajari hadis, penting memperhatikan sumber, kualitas, dan penjelasan ulama; jangan menyebarkan kutipan yang tidak jelas asalnya.</p>
<h4>3. Fungsi Al-Qur'an dan hadis</h4><p>Al-Qur'an menjadi petunjuk dan dasar ajaran Islam. Hadis menjelaskan serta memberi contoh pelaksanaan ajaran, misalnya tata cara salat yang dipraktikkan Nabi.</p>
<h4>4. Adab membaca Al-Qur'an</h4><ul><li>Menjaga kebersihan dan bersikap hormat.</li><li>Membaca dengan tartil dan memperbaiki makhraj melalui bimbingan.</li><li>Mendengarkan ketika ayat dibacakan.</li><li>Berusaha memahami makna dengan tafsir atau penjelasan tepercaya.</li><li>Mengamalkan pesan kebaikan yang dipahami.</li></ul>
<div class="lesson-note"><strong>Kegiatan:</strong> Pilih satu surah pendek, baca di hadapan guru atau orang tua, lalu tuliskan satu pesan yang kamu pelajari.</div>
<h4>Rangkuman</h4><p>Al-Qur'an merupakan wahyu Allah, sedangkan hadis merekam tuntunan Nabi Muhammad SAW. Keduanya menjadi pedoman penting dalam kehidupan muslim.</p>
<details class="lesson-review"><summary>Latihan pemahaman Bab 6</summary><p><strong>1.</strong> Melalui malaikat siapa Al-Qur'an disampaikan kepada Nabi Muhammad SAW?</p><p><strong>Jawaban:</strong> Malaikat Jibril.</p><p><strong>2.</strong> Mengapa kita perlu memeriksa sumber hadis?</p><p><strong>Jawaban:</strong> Agar tidak menyebarkan riwayat yang keliru atau tidak jelas kualitas dan asalnya.</p></details>
`
},
{
title:"Bab 7 — Puasa, Zakat, Haji, dan Umrah",
content: `
<h3>Bab 7 — Puasa, Zakat, Haji, dan Umrah</h3>
<p><strong>Tujuan pembelajaran:</strong> Menjelaskan tujuan puasa, mengenali zakat, dan membedakan secara umum haji dengan umrah.</p>
<h4>1. Puasa Ramadan</h4><p>Puasa Ramadan adalah ibadah menahan diri dari hal-hal yang membatalkan puasa sejak terbit fajar hingga terbenam matahari, disertai niat dan memenuhi ketentuan syariat. QS. Al-Baqarah [2]: 183 menjelaskan kewajiban puasa dan tujuan agar manusia bertakwa.</p><p>Puasa melatih kesabaran, pengendalian diri, kejujuran, rasa syukur, dan kepedulian kepada orang yang kekurangan. Ada orang yang mendapat keringanan atau ketentuan khusus, sehingga pembahasannya perlu dipelajari bersama guru fikih.</p>
<h4>2. Zakat</h4><p>Zakat adalah kewajiban mengeluarkan bagian harta tertentu apabila syaratnya terpenuhi dan disalurkan kepada golongan yang berhak. Zakat fitrah berkaitan dengan akhir Ramadan, sedangkan zakat mal berkaitan dengan harta yang memenuhi ketentuan seperti nisab dan haul pada jenis harta tertentu. Besaran dan ketentuan praktis dapat mengikuti panduan lembaga zakat resmi.</p><p><strong>Infak</strong> adalah mengeluarkan harta untuk kebaikan, sedangkan <strong>sedekah</strong> memiliki makna luas dan dapat berupa bantuan nonmateri.</p>
<h4>3. Haji dan umrah</h4><p>Haji adalah ibadah ke Baitullah pada waktu tertentu dengan rangkaian amalan yang telah ditetapkan. Haji wajib sekali seumur hidup bagi muslim yang memenuhi syarat dan mampu. Umrah adalah ibadah ke Baitullah dengan rangkaian ihram, tawaf, sa'i, dan tahallul; pelaksanaannya tidak terikat hanya pada waktu haji.</p>
<h4>4. Nilai sosial ibadah</h4><p>Puasa menumbuhkan empati, zakat membantu pemerataan dan kepedulian sosial, sedangkan haji memperlihatkan persaudaraan umat Islam dari berbagai tempat.</p>
<div class="lesson-note"><strong>Contoh:</strong> Mengumpulkan bantuan untuk teman yang membutuhkan merupakan latihan kepedulian, meskipun tidak menggantikan kewajiban zakat yang memiliki aturan khusus.</div>
<h4>Rangkuman</h4><p>Puasa melatih takwa dan pengendalian diri. Zakat memiliki aturan dan penerima tertentu. Haji dan umrah adalah ibadah ke Baitullah dengan ketentuan masing-masing.</p>
<details class="lesson-review"><summary>Latihan pemahaman Bab 7</summary><p><strong>1.</strong> Apa tujuan puasa menurut QS. Al-Baqarah [2]: 183?</p><p><strong>Jawaban:</strong> Agar orang beriman bertakwa.</p><p><strong>2.</strong> Apa perbedaan waktu pelaksanaan haji dan umrah?</p><p><strong>Jawaban:</strong> Haji memiliki waktu khusus, sedangkan umrah dapat dilakukan di luar waktu haji.</p></details>
`
},
{
title:"Bab 8 — Akhlak dan Sejarah Islam",
content: `
<h3>Bab 8 — Akhlak dan Sejarah Islam</h3>
<p><strong>Tujuan pembelajaran:</strong> Mengidentifikasi akhlak terpuji, memberi contoh penerapannya, dan menyebutkan peristiwa penting dalam sejarah awal Islam.</p>
<h4>1. Pengertian akhlak</h4><p>Akhlak adalah sifat dan perilaku yang tercermin dalam tindakan seseorang. Islam mengajarkan akhlak terpuji seperti jujur, amanah, sabar, adil, rendah hati, menepati janji, dan menyayangi sesama.</p>
<h4>2. Akhlak dalam berbagai lingkungan</h4><ul><li><strong>Di rumah:</strong> menghormati orang tua, membantu pekerjaan sesuai kemampuan, dan berbicara santun.</li><li><strong>Di sekolah:</strong> tidak menyontek, menghargai guru, tidak merundung, dan bekerja sama.</li><li><strong>Di masyarakat:</strong> menjaga kebersihan, menghormati tetangga, membantu orang yang kesulitan, dan menjaga fasilitas umum.</li><li><strong>Di ruang digital:</strong> memeriksa kebenaran informasi, tidak menghina, menjaga privasi, dan tidak menyebarkan fitnah.</li></ul>
<h4>3. Keteladanan Nabi Muhammad SAW</h4><p>Nabi Muhammad SAW dikenal dengan sifat amanah dan kejujuran. Umat Islam mempelajari keteladanan beliau dalam menyampaikan kebenaran, bersikap sabar, bermusyawarah, dan memperlakukan orang lain dengan baik.</p>
<h4>4. Pengantar sejarah Islam</h4><p>Nabi Muhammad SAW menerima wahyu pertama di Gua Hira. Dakwah Islam pada awalnya dilakukan di Makkah. Karena tekanan terhadap kaum muslimin, Nabi dan para sahabat kemudian berhijrah ke Madinah pada tahun 622 M. Di Madinah, umat Islam membangun kehidupan masyarakat yang teratur dan memperkuat persaudaraan.</p><p>Setelah Nabi Muhammad SAW wafat, kepemimpinan umat dilanjutkan oleh Khulafaur Rasyidin: Abu Bakar ash-Shiddiq, Umar bin Khattab, Utsman bin Affan, dan Ali bin Abi Talib. Masing-masing memiliki peran dalam menjaga dan mengembangkan masyarakat Islam.</p>
<div class="lesson-note"><strong>Contoh:</strong> Ketika menerima berita di grup kelas, periksa kebenarannya sebelum membagikan. Sikap ini mencerminkan tanggung jawab dan kehati-hatian.</div>
<h4>Rangkuman</h4><p>Akhlak baik perlu diterapkan dalam kehidupan nyata. Sejarah Islam memberi teladan tentang kesabaran, persaudaraan, amanah, dan kepemimpinan.</p>
<details class="lesson-review"><summary>Latihan pemahaman Bab 8</summary><p><strong>1.</strong> Sebutkan dua contoh akhlak terpuji di sekolah.</p><p><strong>Jawaban:</strong> Jujur saat ujian dan menghormati guru atau teman.</p><p><strong>2.</strong> Nabi Muhammad SAW berhijrah dari Makkah ke kota apa?</p><p><strong>Jawaban:</strong> Madinah.</p></details>
`
}];

let currentLearningLesson = 0;

function renderLearningLesson() {
    const content = document.getElementById("learning-content");
    const previous = document.getElementById("previous-lesson");
    const next = document.getElementById("next-lesson");
    const finish = document.getElementById("finish-learning");

    if (!content || !previous || !next || !finish) {
        console.error("Elemen navigasi belajar tidak lengkap.");
        return;
    }

    const lesson = learningLessons[currentLearningLesson];
    const lessonCounter = document.getElementById("lesson-counter");
    if (lessonCounter) {
        lessonCounter.textContent =
            "Bab " + (currentLearningLesson + 1) + " dari " + learningLessons.length;
    }

    // Konten berasal dari materi statis yang ditulis di dalam aplikasi.
    content.innerHTML = lesson.content;

    const learningProgressFill = document.getElementById("learning-progress-fill");
    if (learningProgressFill) {
        learningProgressFill.style.width =
            ((currentLearningLesson + 1) / learningLessons.length * 100) + "%";
    }

    previous.disabled = currentLearningLesson === 0;
    next.disabled = currentLearningLesson === learningLessons.length - 1;
    finish.style.display = currentLearningLesson === learningLessons.length - 1 ? "block" : "none";
}

// Tombol Sebelumnya
document.getElementById("previous-lesson")
    ?.addEventListener("click", function() {
        if (currentLearningLesson > 0) {
            currentLearningLesson--;
            renderLearningLesson();
        }
    });

// Tombol Berikutnya
document.getElementById("next-lesson")
    ?.addEventListener("click", function() {
        if (currentLearningLesson < learningLessons.length - 1) {
            currentLearningLesson++;
            renderLearningLesson();
        }
    });

// XP Belajar Islam diberikan per bab, bukan satu kali untuk seluruh materi.
document.getElementById("finish-learning")
    ?.addEventListener("click", function() {
        const lessonKey = "muslimQuestLessonXP_" + currentLearningLesson;
        const alreadyClaimed = localStorage.getItem(lessonKey) === "true";

        // TPI tetap satu kali untuk penyelesaian rangkaian Belajar Islam.
        awardTpiPoints("learning");

        if (alreadyClaimed) {
            alert("XP untuk bab ini sudah pernah diperoleh. Lanjutkan ke bab berikutnya.");
            return;
        }

        const lessonXP = 10;
        totalXP += lessonXP;
        localStorage.setItem("muslimQuestXP", String(totalXP));
        localStorage.setItem(lessonKey, "true");

        if (!sessionCompletedActivities.includes(0)) {
            sessionCompletedActivities.push(0);
        }

        updateDashboard();
        alert("Bab selesai! Kamu mendapatkan " + lessonXP + " XP.");
    });

// ======================================
// SIDEBAR NAVIGATION + ACCOUNT PAGES
// ======================================
(function initSidebarNavigation() {
    const navLinks = document.querySelectorAll(".navigation .nav-link[data-nav]");
    const mainContent = document.querySelector(".main-content");
    const profileNameKey = "muslimQuestDisplayName";
    const savedName = localStorage.getItem(profileNameKey) || "Pengguna";

    const accountLayer = document.createElement("div");
    accountLayer.className = "mq-account-overlay";
    accountLayer.id = "mq-account-overlay";
    accountLayer.innerHTML = `
      <section class="mq-account-panel" role="dialog" aria-modal="true" aria-labelledby="mq-account-title">
        <button type="button" class="mq-account-close" aria-label="Tutup">×</button>
        <div id="mq-account-body"></div>
      </section>`;
    document.body.appendChild(accountLayer);

    const accountBody = accountLayer.querySelector("#mq-account-body");
    const closeAccount = () => { accountLayer.style.display = "none"; };
    accountLayer.querySelector(".mq-account-close").addEventListener("click", closeAccount);
    accountLayer.addEventListener("click", event => {
        if (event.target === accountLayer) closeAccount();
    });

    function setActive(key) {
        navLinks.forEach(link => {
            const active = link.dataset.nav === key;
            link.classList.toggle("active", active);
            if (active) link.setAttribute("aria-current", "page");
            else link.removeAttribute("aria-current");
        });
    }

    function closeFeatureLayers() {
        const learning = document.getElementById("learning-modal");
        const challenges = document.getElementById("challenge-modal");
        const quiz = document.querySelector(".quiz-overlay");
        if (learning) learning.style.display = "none";
        if (challenges) challenges.style.display = "none";
        if (quiz) quiz.style.display = "none";
        closeAccount();
    }

    function openAccountPage(type) {
        accountLayer.style.display = "flex";
        if (type === "profile") {
            const name = localStorage.getItem(profileNameKey) || "Pengguna";
            accountBody.innerHTML = `
              <p class="mq-account-eyebrow">AKUN MUSLIMQUEST</p>
              <h2 id="mq-account-title">Profil Saya</h2>
              <p class="mq-account-description">Ringkasan perjalanan belajarmu di MuslimQuest.</p>
              <div class="mq-profile-summary">
                <div class="mq-profile-avatar">${(name.trim()[0] || "U").toUpperCase()}</div>
                <div><strong>${escapeHtml(name)}</strong><small>Pembelajar MuslimQuest</small></div>
              </div>
              <div class="mq-account-stats">
                <div><small>Total XP</small><strong>${Number(localStorage.getItem("muslimQuestXP")) || 0} XP</strong></div>
                <div><small>TPI Point</small><strong>${Number(localStorage.getItem("muslimQuestTpiPoints")) || 0} TP</strong></div>
              </div>`;
        } else {
            const name = localStorage.getItem(profileNameKey) || "Pengguna";
            accountBody.innerHTML = `
              <p class="mq-account-eyebrow">PREFERENSI</p>
              <h2 id="mq-account-title">Pengaturan</h2>
              <p class="mq-account-description">Atur nama tampilan yang digunakan di MuslimQuest.</p>
              <form id="mq-settings-form" class="mq-settings-form">
                <label for="mq-display-name">Nama tampilan</label>
                <input id="mq-display-name" name="displayName" maxlength="32" value="${escapeHtml(name)}" required>
                <button type="submit">Simpan perubahan</button>
              </form>
              <p class="mq-settings-note">Perubahan nama hanya memengaruhi tampilan profil. XP, TPI, materi, dan progres tidak dihapus.</p>`;
            accountBody.querySelector("#mq-settings-form").addEventListener("submit", event => {
                event.preventDefault();
                const nextName = accountBody.querySelector("#mq-display-name").value.trim();
                if (!nextName) return;
                localStorage.setItem(profileNameKey, nextName);
                const topName = document.querySelector(".user-profile strong");
                if (topName) topName.textContent = nextName;
                const topAvatar = document.querySelector(".user-profile .avatar");
                if (topAvatar) topAvatar.textContent = nextName[0].toUpperCase();
                closeAccount();
            });
        }
    }

    function escapeHtml(value) {
        return String(value).replace(/[&<>"']/g, char => ({
            "&":"&amp;", "<":"&lt;", ">":"&gt;", '"':"&quot;", "'":"&#39;"
        })[char]);
    }

    const storedName = localStorage.getItem(profileNameKey);
    if (storedName) {
        const topName = document.querySelector(".user-profile strong");
        const topAvatar = document.querySelector(".user-profile .avatar");
        if (topName) topName.textContent = storedName;
        if (topAvatar) topAvatar.textContent = storedName[0].toUpperCase();
    }

    // Keep the sidebar highlight in sync when a feature is opened
    // from a dashboard card, not only from the sidebar.
    function syncNavForFeature(feature) {
        const key = feature === "learning" ? "learning" :
                    feature === "quiz" ? "quiz" :
                    feature === "challenges" ? "challenges" : "dashboard";
        setActive(key);
    }

    // Escape closes open overlays; it does not clear or reset any saved data.
    document.addEventListener("keydown", event => {
        if (event.key === "Escape") {
            closeFeatureLayers();
            setActive("dashboard");
        }
    });

    // Clicking outside account dialog closes it on touch and desktop.
    navLinks.forEach(link => {
        link.addEventListener("click", event => {
            event.preventDefault();
            const action = link.dataset.nav;
            closeFeatureLayers();
            setActive(action);

            if (action === "dashboard") {
                if (mainContent) mainContent.scrollTo({ top: 0, behavior: "smooth" });
                else window.scrollTo({ top: 0, behavior: "smooth" });
                return;
            }
            if (action === "learning") {
                syncNavForFeature("learning");
                if (typeof openLearningModal === "function") openLearningModal();
                return;
            }
            if (action === "quiz") {
                syncNavForFeature("quiz");
                if (typeof startQuiz === "function") startQuiz();
                return;
            }
            if (action === "challenges") {
                const opener = document.getElementById("open-challenges");
                syncNavForFeature("challenges");
                if (opener) opener.click();
                return;
            }
            if (action === "profile" || action === "settings") {
                openAccountPage(action);
            }
        });
    });

    const cardLearning = document.getElementById("open-learning");
    const cardQuiz = document.getElementById("start-quiz");
    const cardChallenges = document.getElementById("open-challenges");
    if (cardLearning) cardLearning.addEventListener("click", () => syncNavForFeature("learning"));
    if (cardQuiz) cardQuiz.addEventListener("click", () => syncNavForFeature("quiz"));
    if (cardChallenges) cardChallenges.addEventListener("click", () => syncNavForFeature("challenges"));

    const brand = document.querySelector(".brand");
    if (brand) {
        brand.setAttribute("role", "button");
        brand.setAttribute("tabindex", "0");
        brand.setAttribute("aria-label", "Kembali ke Dashboard");
        brand.addEventListener("click", () => {
            closeFeatureLayers();
            setActive("dashboard");
            window.scrollTo({ top: 0, behavior: "smooth" });
        });
        brand.addEventListener("keydown", event => {
            if (event.key === "Enter" || event.key === " ") {
                event.preventDefault();
                brand.click();
            }
        });
    }
})();
