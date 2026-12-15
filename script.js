// 1. Buka & Tutup Pop-up Login
const loginModal = document.getElementById("login-modal");
const openLoginBtn = document.getElementById("open-login");
const ctaLoginBtn = document.getElementById("cta-login");
const closeLoginBtn = document.getElementById("close-login");

if (openLoginBtn) openLoginBtn.addEventListener("click", () => loginModal.style.display = "flex");
if (ctaLoginBtn) ctaLoginBtn.addEventListener("click", () => loginModal.style.display = "flex");
if (closeLoginBtn) closeLoginBtn.addEventListener("click", () => loginModal.style.display = "none");

window.addEventListener("click", (e) => {
    if (e.target === loginModal) loginModal.style.display = "none";
});

// 2. Ganti Peran Siswa SMA / Guru Fisika
const roleBtns = document.querySelectorAll(".role-btn");
const labelId = document.getElementById("label-id");
const usernameInput = document.getElementById("username");

roleBtns.forEach(btn => {
    btn.addEventListener("click", () => {
        roleBtns.forEach(b => b.classList.remove("active"));
        btn.classList.add("active");

        if (btn.dataset.role === "guru") {
            labelId.textContent = "NIP / Email Guru";
            usernameInput.placeholder = "Masukkan NIP atau email guru";
        } else {
            labelId.textContent = "NISN / Email Siswa";
            usernameInput.placeholder = "Masukkan NISN atau email";
        }
    });
});

// 3. Ganti Mode Terang / Gelap
const themeToggle = document.getElementById("theme-toggle");
if (themeToggle) {
    themeToggle.addEventListener("click", () => {
        document.body.classList.toggle("dark-mode");
        themeToggle.textContent = document.body.classList.contains("dark-mode") ? "☀️" : "🌙";
    });
}

// 4. Proses Login -> Simpan Nama -> Pindah Otomatis ke beranda.html
const loginForm = document.getElementById("form-login-fisiq");
if (loginForm) {
    loginForm.addEventListener("submit", (e) => {
        e.preventDefault();

        const namaUser = document.getElementById("username").value.trim();
        const activeRole = document.querySelector(".role-btn.active");
        const peranUser = activeRole ? activeRole.textContent : "Siswa SMA";

        // Simpan nama & peran pengguna agar muncul di halaman beranda
        localStorage.setItem("fisiq_user", namaUser);
        localStorage.setItem("fisiq_role", peranUser);

        // Langsung arahkan ke halaman beranda.html
        window.location.href = "beranda.html";
    });
}