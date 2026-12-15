// Tampilkan profil user dari localStorage
const savedUser = localStorage.getItem("fisiq_user") || "Siswa SMA";
const savedRole = localStorage.getItem("fisiq_role") || "Siswa SMA";

document.getElementById("user-name-display").textContent = savedUser;
document.getElementById("user-role-display").textContent = savedRole;
document.getElementById("user-avatar").textContent = savedUser.charAt(0).toUpperCase();

const dataMateri = {
    1: {
        judul: "Materi Pertemuan 1: Tekanan Hidrostatis & Hukum Archimedes",
        badge: "Pertemuan 1 • Bahan Ajar PDF",
        emoji: "🌊",
        adaPDF: true,
        filePDF: "materi-pertemuan1.pdf",
        keterangan: "Pelajari seluruh slide materi Tekanan Hidrostatis, Gaya Hidrostatis, Hukum Pokok Hidrostatis (Pipa U), dan Prinsip Archimedes di bawah ini sebelum mengerjakan E-LKPD atau Quiz."
    },
    2: {
        judul: "Materi Pertemuan 2",
        badge: "Pertemuan 2 • Segera Hadir",
        emoji: "🚢",
        adaPDF: false,
        keterangan: "Bahan ajar PDF untuk Pertemuan 2 sedang disusun oleh guru dan akan segera diunggah di bagian ini."
    },
    3: {
        judul: "Materi Pertemuan 3",
        badge: "Pertemuan 3 • Segera Hadir",
        emoji: "💧",
        adaPDF: false,
        keterangan: "Bahan ajar PDF untuk Pertemuan 3 sedang disusun oleh guru dan akan segera diunggah di bagian ini."
    }
};

function pilihMateri(nomor) {
    [1, 2, 3].forEach(n => {
        const btn = document.getElementById(`btn-materi-${n}`);
        if (n === nomor) btn.classList.add("active");
        else btn.classList.remove("active");
    });

    const item = dataMateri[nomor];
    const container = document.getElementById("materi-container");

    if (item.adaPDF) {
        container.innerHTML = `
            <div class="materi-header">
                <h2>${item.judul}</h2>
                <span class="materi-tag">${item.badge}</span>
            </div>

            <div class="fenomena-banner">
                <div class="fenomena-emoji">${item.emoji}</div>
                <div>
                    <strong>📌 Petunjuk Belajar:</strong>
                    <p>${item.keterangan}</p>
                </div>
            </div>

            <!-- Penampil PDF Slide Materi -->
            <div style="margin-bottom: 22px; border: 2px solid #BAE6FD; border-radius: 18px; overflow: hidden; background: #F8FAFC;">
                <div style="background: #E0F2FE; padding: 12px 18px; display: flex; justify-content: space-between; align-items: center; flex-wrap: wrap; gap: 10px;">
                    <strong style="color: #0284C7; font-size: 0.9rem;">📑 Slide Materi Pertemuan 1 (40 Halaman)</strong>
                    <a href="${item.filePDF}" download="Materi_Pertemuan_1_FisiQ.pdf" style="background: #FACC15; color: #1E293B; text-decoration: none; padding: 7px 16px; border-radius: 50px; font-weight: 700; font-size: 0.8rem;">
                        ⬇️ Unduh PDF Materi
                    </a>
                </div>
                <iframe src="${item.filePDF}" width="100%" height="600px" style="border: none; display: block;"></iframe>
            </div>

            <div class="materi-footer-cta">
                <p>Selesai mempelajari slide Pertemuan 1? Lanjutkan ke latihan berikutnya!</p>
                <div class="cta-group">
                    <button class="btn-go-lkpd" onclick="window.location.href='lkpd.html'">📝 Kerjakan E-LKPD</button>
                    <button class="btn-go-quiz" onclick="window.location.href='quiz.html'">🏆 Mulai Quiz</button>
                </div>
            </div>
        `;
    } else {
        container.innerHTML = `
            <div class="materi-header">
                <h2>${item.judul}</h2>
                <span class="materi-tag">${item.badge}</span>
            </div>

            <div class="fenomena-banner" style="margin-bottom: 0;">
                <div class="fenomena-emoji">${item.emoji}</div>
                <div>
                    <strong>⏳ Ruang Materi ${item.badge.split("•")[0].trim()}</strong>
                    <p>${item.keterangan}</p>
                </div>
            </div>
        `;
    }
}

// Muat Materi Pertemuan 1 secara default
const urlParamsMateri = new URLSearchParams(window.location.search);
const pMateri = Number(urlParamsMateri.get("pertemuan")) || 1;
pilihMateri(pMateri);