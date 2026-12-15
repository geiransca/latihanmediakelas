// 1. Tampilkan profil user & nilai terakhir dari localStorage
const savedUser = localStorage.getItem("fisiq_user") || "Siswa SMA";
const savedRole = localStorage.getItem("fisiq_role") || "Siswa SMA";
const lastQuizGrade = localStorage.getItem("fisiq_last_grade");

const greetingEl = document.getElementById("greeting-text");
const nameEl = document.getElementById("user-name-display");
const roleEl = document.getElementById("user-role-display");
const avatarEl = document.getElementById("user-avatar");

if (greetingEl) greetingEl.textContent = `Halo, ${savedUser}!`;
if (nameEl) nameEl.textContent = savedUser;
if (roleEl) {
    roleEl.textContent = lastQuizGrade
        ? `${savedRole} • Nilai Terakhir: ${lastQuizGrade}`
        : savedRole;
}
if (avatarEl) avatarEl.textContent = savedUser.charAt(0).toUpperCase();

// 2. Tombol Keluar kembali ke halaman login utama
const logoutBtn = document.getElementById("btn-logout");
if (logoutBtn) {
    logoutBtn.addEventListener("click", () => {
        localStorage.removeItem("fisiq_user");
        localStorage.removeItem("fisiq_role");
        localStorage.removeItem("fisiq_role_key");
        window.location.href = "tampilanutama.html";
    });
}

// 3. Integrasi Navigasi Utama Beranda -> Materi, LKPD, dan Quiz
function pilihMenu(namaMenu, pertemuan = 1) {
    const tujuan = namaMenu.toLowerCase();

    if (tujuan.includes("materi")) {
        window.location.href = `materi.html?pertemuan=${pertemuan}`;
    } else if (tujuan.includes("lkpd")) {
        window.location.href = `lkpd.html?pertemuan=${pertemuan}`;
    } else if (tujuan.includes("quiz")) {
        window.location.href = `quiz.html?pertemuan=${pertemuan}`;
    }
}