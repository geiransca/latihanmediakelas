// Tampilkan profil user dari localStorage
const savedUser = localStorage.getItem("fisiq_user") || "Siswa SMA";
const savedRole = localStorage.getItem("fisiq_role") || "Siswa SMA";

document.getElementById("user-name-display").textContent = savedUser;
document.getElementById("user-role-display").textContent = savedRole;
document.getElementById("user-avatar").textContent = savedUser.charAt(0).toUpperCase();

function pilihLKPD(nomor) {
    [1, 2, 3].forEach(n => {
        const btn = document.getElementById(`btn-lkpd-${n}`);
        if (n === nomor) btn.classList.add("active");
        else btn.classList.remove("active");
    });

    const container = document.getElementById("worksheet-container");

    if (nomor === 1) {
        container.innerHTML = `
            <div class="ws-header">
                <h2>LKPD Pertemuan 1: Tekanan Hidrostatis & Prinsip Archimedes</h2>
                <span class="ws-tag">Pertemuan 1 • Interaktif Lengkap</span>
            </div>

            <!-- Tujuan Pembelajaran & Petunjuk Belajar (Halaman 2 PDF) -->
            <div class="info-grid-2">
                <div class="guide-box yellow-tint">
                    <h4>🎯 Tujuan Pembelajaran</h4>
                    <p>
                        Setelah mengerjakan LKPD ini kamu mampu:<br>
                        <strong>(A)</strong> Menjelaskan dan menghitung tekanan hidrostatis, tekanan mutlak, dan gaya hidrostatis serta menerapkan Hukum Pokok Hidrostatis;<br>
                        <strong>(B)</strong> Menjelaskan dan menghitung gaya apung dan berat semu serta menentukan benda terapung, melayang, atau tenggelam.
                    </p>
                </div>

                <div class="guide-box">
                    <h4>📋 Petunjuk Belajar</h4>
                    <ol>
                        <li>Kerjakan LKPD ini secara mandiri dan jujur selama pembelajaran. Bertanyalah kepada guru jika mengalami kesulitan.</li>
                        <li>Bacalah setiap kegiatan dan petunjuk pengerjaan dengan teliti.</li>
                        <li>Pastikan semua besaran menggunakan satuan SI.</li>
                        <li>Amati ilustrasi dan data yang tersedia pada setiap kegiatan sebagai pengganti praktikum langsung.</li>
                        <li>Ikuti diskusi dan pembahasan bersama guru dengan santun.</li>
                        <li>Setelah selesai, periksa kembali jawabanmu sebelum dikumpulkan.</li>
                    </ol>
                </div>
            </div>

            <form id="form-lkpd-1" onsubmit="nilaiLKPD1(event)">
                <!-- Identitas Siswa -->
                <div class="grid-2-col">
                    <div class="lkpd-question">
                        <label for="kelas-siswa">Kelas</label>
                        <input type="text" id="kelas-siswa" class="lkpd-input" placeholder="Contoh: XI IPA 1" required>
                    </div>
                    <div class="lkpd-question">
                        <label for="kelompok-siswa">Kelompok</label>
                        <input type="text" id="kelompok-siswa" class="lkpd-input" placeholder="Contoh: Kelompok 1 / Mandiri" required>
                    </div>
                </div>

                <!-- FENOMENA 1: Pengaruh Kedalaman Air Terhadap Tekanan (Halaman 2 PDF) -->
                <div class="fenomena-card">
                    <span class="fenomena-badge">★ FENOMENA 1 • PENGARUH KEDALAMAN AIR TERHADAP TEKANAN</span>
                    <div class="fenomena-grid">
                        <!-- Ilustrasi 1: Struktur Bendungan -->
                        <div class="ilustrasi-item">
                            <svg viewBox="0 0 220 130">
                                <rect x="0" y="25" width="110" height="95" fill="#7DD3FC"/>
                                <path d="M105,15 L125,15 L155,120 L105,120 Z" fill="#94A3B8"/>
                                <rect x="0" y="120" width="220" height="10" fill="#78350F"/>
                                <text x="12" y="45" font-size="10" fill="#0369A1" font-weight="bold">10m ➔</text>
                                <text x="12" y="75" font-size="11" fill="#0369A1" font-weight="bold">50m ➔➔</text>
                                <text x="12" y="108" font-size="12" fill="#0369A1" font-weight="bold">100m ➔➔➔</text>
                                <text x="115" y="10" font-size="9" fill="#1E293B" font-weight="bold">Struktur Bendungan</text>
                            </svg>
                            <p><strong>Struktur Bendungan:</strong> Dinding bendungan dibuat makin tebal ke arah dasar karena tekanan air meningkat seiring kedalaman.</p>
                        </div>

                        <!-- Ilustrasi 2: Pengalaman Penyelam -->
                        <div class="ilustrasi-item">
                            <svg viewBox="0 0 220 130">
                                <rect x="0" y="0" width="220" height="130" rx="10" fill="#E0F2FE"/>
                                <circle cx="65" cy="35" r="14" fill="#0284C7"/>
                                <rect x="45" y="30" width="25" height="8" rx="4" fill="#FACC15"/>
                                <text x="90" y="35" font-size="10" fill="#0369A1" font-weight="bold">5 m: Telinga Normal</text>
                                <path d="M65,55 L65,85" stroke="#0284C7" stroke-width="2" stroke-dasharray="3"/>
                                <circle cx="65" cy="100" r="16" fill="#0369A1"/>
                                <text x="90" y="98" font-size="10" fill="#DC2626" font-weight="bold">Makin Dalam:</text>
                                <text x="90" y="112" font-size="10" fill="#DC2626" font-weight="bold">Telinga Tertekan/Sakit</text>
                            </svg>
                            <p><strong>Pengalaman Penyelam:</strong> Penyelam yang menyelam makin dalam merasakan telinganya makin tertekan.</p>
                        </div>
                    </div>

                    <div class="dugaanku-box">
                        <label for="dugaan-1">💭 Dugaanku: Faktor apa yang menentukan besar tekanan di dalam zat cair? Apakah bentuk wadah berpengaruh?</label>
                        <textarea id="dugaan-1" rows="2" class="lkpd-textarea" placeholder="Tuliskan dugaan awalmu di sini..." required></textarea>
                    </div>
                </div>

                <!-- Kegiatan 1: Tabel Prediksi Botol Berlubang (Halaman 3 PDF) -->
                <h3 class="lkpd-section-title">💧 Kegiatan 1. Memprediksi dan Bernalar (Botol 3 Lubang)</h3>
                <p style="font-size: 0.88rem; color: #475569; margin-bottom: 12px;">
                    Bayangkan sebuah botol bening berisi penuh air dengan tiga lubang kecil pada ketinggian berbeda (lubang atas, tengah, dan bawah). Semua lubang dibuka bersamaan. Lengkapi prediksimu pada tabel.
                </p>

                <table class="lkpd-table">
                    <thead>
                        <tr>
                            <th>Lubang</th>
                            <th>Kedalaman dari Permukaan Air</th>
                            <th>Prediksi Tekanan Air (kecil/sedang/besar)</th>
                            <th>Prediksi Jarak Pancar (terdekat/sedang/terjauh)</th>
                        </tr>
                    </thead>
                    <tbody>
                        <tr>
                            <td><strong>Atas</strong></td>
                            <td>Paling dangkal</td>
                            <td>
                                <select id="t-atas-tek" class="lkpd-select" required>
                                    <option value="">-- Pilih --</option>
                                    <option value="kecil">Kecil</option>
                                    <option value="sedang">Sedang</option>
                                    <option value="besar">Besar</option>
                                </select>
                            </td>
                            <td>
                                <select id="t-atas-jar" class="lkpd-select" required>
                                    <option value="">-- Pilih --</option>
                                    <option value="terdekat">Terdekat</option>
                                    <option value="sedang">Sedang</option>
                                    <option value="terjauh">Terjauh</option>
                                </select>
                            </td>
                        </tr>
                        <tr>
                            <td><strong>Tengah</strong></td>
                            <td>Sedang</td>
                            <td>
                                <select id="t-tengah-tek" class="lkpd-select" required>
                                    <option value="">-- Pilih --</option>
                                    <option value="kecil">Kecil</option>
                                    <option value="sedang">Sedang</option>
                                    <option value="besar">Besar</option>
                                </select>
                            </td>
                            <td>
                                <select id="t-tengah-jar" class="lkpd-select" required>
                                    <option value="">-- Pilih --</option>
                                    <option value="terdekat">Terdekat</option>
                                    <option value="sedang">Sedang</option>
                                    <option value="terjauh">Terjauh</option>
                                </select>
                            </td>
                        </tr>
                        <tr>
                            <td><strong>Bawah</strong></td>
                            <td>Paling dalam</td>
                            <td>
                                <select id="t-bawah-tek" class="lkpd-select" required>
                                    <option value="">-- Pilih --</option>
                                    <option value="kecil">Kecil</option>
                                    <option value="sedang">Sedang</option>
                                    <option value="besar">Besar</option>
                                </select>
                            </td>
                            <td>
                                <select id="t-bawah-jar" class="lkpd-select" required>
                                    <option value="">-- Pilih --</option>
                                    <option value="terdekat">Terdekat</option>
                                    <option value="sedang">Sedang</option>
                                    <option value="terjauh">Terjauh</option>
                                </select>
                            </td>
                        </tr>
                    </tbody>
                </table>

                <div class="lkpd-question">
                    <label for="k1-alasan">1. Dari lubang manakah air diperkirakan memancar paling jauh? Jelaskan alasanmu! &nbsp;|&nbsp; 2. Apa hubungan antara kedalaman dengan tekanan di dalam zat cair?</label>
                    <textarea id="k1-alasan" rows="2" class="lkpd-textarea" placeholder="Tuliskan jawaban no 1 dan no 2 di sini..." required></textarea>
                </div>

                <!-- Kegiatan 2: Soal Latihan Tekanan Hidrostatis & Hukum Pokok (Halaman 4 PDF) -->
                <h3 class="lkpd-section-title">🧮 Kegiatan 2. Soal Latihan</h3>

                <div class="lkpd-question">
                    <label>1. Penyelam berada pada kedalaman 20 m di laut (ρ = 1.030 kg/m³). Tentukan tekanan hidrostatis dan tekanan mutlak yang dialaminya! (g = 10 m/s², P₀ = 100.000 Pa)</label>
                    <div class="grid-2-col">
                        <input type="number" id="k2-ph" class="lkpd-input" placeholder="Tekanan Hidrostatis Ph (Pa)" required>
                        <input type="number" id="k2-pmutlak" class="lkpd-input" placeholder="Tekanan Mutlak P (Pa)" required>
                    </div>
                </div>

                <div class="lkpd-question">
                    <label for="k2-pipau">2. Pipa U berisi air. Pada satu kaki dituangkan minyak (ρ = 800 kg/m³) setinggi 10 cm. Tentukan tinggi kolom air pada kaki lain yang sebanding dengan batas air-minyak! (petunjuk: ρ₁ · h₁ = ρ₂ · h₂)</label>
                    <input type="number" id="k2-pipau" class="lkpd-input" placeholder="Tinggi kolom air (cm)" required>
                </div>

                <div class="lkpd-question">
                    <label for="k2-jendela">3. Jendela kapal selam seluas 0,05 m² berada pada kedalaman 100 m di air. Tentukan gaya hidrostatis pada jendela (abaikan P₀)! (petunjuk: F = P · A)</label>
                    <input type="number" id="k2-jendela" class="lkpd-input" placeholder="Gaya hidrostatis F (N)" required>
                </div>

                <div class="lkpd-question">
                    <label for="k2-bendungan">4. Jelaskan dengan kata-katamu sendiri mengapa dinding bendungan dibuat lebih tebal pada bagian bawah!</label>
                    <textarea id="k2-bendungan" rows="2" class="lkpd-textarea" placeholder="Tuliskan penjelasanmu..." required></textarea>
                </div>

                <!-- FENOMENA 2: Prinsip Archimedes (Halaman 5 PDF) -->
                <div class="fenomena-card">
                    <span class="fenomena-badge">★ FENOMENA 2 • PRINSIP ARCHIMEDES & GAYA APUNG</span>
                    <div class="fenomena-grid">
                        <!-- Gambar 1: Kapal Baja -->
                        <div class="ilustrasi-item">
                            <svg viewBox="0 0 220 120">
                                <rect x="0" y="75" width="220" height="45" fill="#38BDF8"/>
                                <polygon points="45,75 175,75 160,92 60,92" fill="#1E293B"/>
                                <rect x="75" y="55" width="70" height="20" fill="#FACC15"/>
                                <rect x="95" y="40" width="30" height="15" fill="#FFFFFF" stroke="#94A3B8"/>
                            </svg>
                            <p>Kapal baja berbobot ribuan ton dapat berlayar.</p>
                        </div>

                        <!-- Gambar 2: Paku Tenggelam -->
                        <div class="ilustrasi-item">
                            <svg viewBox="0 0 220 120">
                                <rect x="0" y="20" width="220" height="100" fill="#BAE6FD"/>
                                <line x1="95" y1="60" x2="125" y2="95" stroke="#334155" stroke-width="6" stroke-linecap="round"/>
                                <circle cx="105" cy="45" r="3" fill="#FFFFFF"/>
                                <circle cx="115" cy="35" r="4" fill="#FFFFFF"/>
                            </svg>
                            <p>Sedangkan sebuah paku kecil tenggelam.</p>
                        </div>

                        <!-- Gambar 3: Batu Terasa Ringan -->
                        <div class="ilustrasi-item">
                            <svg viewBox="0 0 220 120">
                                <rect x="0" y="30" width="220" height="90" fill="#7DD3FC"/>
                                <ellipse cx="110" cy="78" rx="28" ry="18" fill="#64748B"/>
                                <path d="M110,55 L110,35 M103,42 L110,35 L117,42" stroke="#16A34A" stroke-width="3" fill="none"/>
                            </svg>
                            <p>Batu terasa lebih ringan ketika diangkat di dalam air.</p>
                        </div>

                        <!-- Gambar 4: Telur Air Tawar vs Air Garam -->
                        <div class="ilustrasi-item">
                            <svg viewBox="0 0 220 120">
                                <!-- Gelas Air Tawar -->
                                <rect x="25" y="25" width="65" height="85" fill="#E0F2FE" stroke="#0284C7" stroke-width="2"/>
                                <ellipse cx="57" cy="96" rx="11" ry="8" fill="#F59E0B"/>
                                <text x="33" y="18" font-size="9" fill="#1E293B" font-weight="bold">Air tawar</text>
                                <!-- Gelas Air Garam -->
                                <rect x="125" y="25" width="65" height="85" fill="#BAE6FD" stroke="#0284C7" stroke-width="2"/>
                                <ellipse cx="157" cy="42" rx="11" ry="8" fill="#F59E0B"/>
                                <text x="132" y="18" font-size="9" fill="#1E293B" font-weight="bold">Air garam</text>
                            </svg>
                            <p>Telur dapat tenggelam di air tawar, tetapi terapung di air garam.</p>
                        </div>
                    </div>

                    <div class="dugaanku-box">
                        <label for="dugaan-2">💭 Dugaanku: Gaya apa yang mendorong benda ke atas, dan kapan benda terapung, melayang, atau tenggelam?</label>
                        <textarea id="dugaan-2" rows="2" class="lkpd-textarea" placeholder="Tuliskan dugaanmu berdasarkan 4 gambar di atas..." required></textarea>
                    </div>
                </div>

                <!-- Kegiatan 6: Soal Latihan Archimedes (Halaman 5 & 6 PDF) -->
                <h3 class="lkpd-section-title">🚢 Kegiatan 6. Soal Latihan</h3>

                <div class="lkpd-question">
                    <label>1. Balok kayu (ρ = 600 kg/m³, V = 0,02 m³) terapung di air (ρ air = 1.000 kg/m³, g = 10 m/s²). Tentukan gaya apung dan volume yang tercelup!</label>
                    <div class="grid-2-col">
                        <input type="number" step="any" id="k3-fa" class="lkpd-input" placeholder="Gaya apung FA (N)" required>
                        <input type="number" step="any" id="k3-vcelup" class="lkpd-input" placeholder="Volume yang tercelup (m³)" required>
                    </div>
                </div>

                <div class="lkpd-question">
                    <label for="k3-cairanx">2. Sebuah benda beratnya 20 N di udara, 15 N di dalam air (ρ = 1.000 kg/m³), dan 16 N di dalam cairan X. Tentukan massa jenis cairan X (kg/m³)!</label>
                    <input type="number" id="k3-cairanx" class="lkpd-input" placeholder="Massa jenis cairan X (kg/m³)" required>
                </div>

                <div class="lkpd-question">
                    <label for="k3-ballast">3. Jelaskan bagaimana kapal selam dapat menyelam, melayang, dan naik ke permukaan menggunakan tangki ballast!</label>
                    <textarea id="k3-ballast" rows="2" class="lkpd-textarea" placeholder="Tuliskan penjelasan lengkapmu..." required></textarea>
                </div>

                <!-- Refleksi Pembelajaran (Halaman 6 PDF) -->
                <h3 class="lkpd-section-title">📝 Refleksi Pembelajaran</h3>
                <p style="font-size: 0.85rem; color: #475569; margin-bottom: 10px;">Beri tanda pada kolom yang sesuai dengan kondisimu saat ini:</p>
                <table class="lkpd-table">
                    <thead>
                        <tr>
                            <th>Pernyataan</th>
                            <th>Kondisiku Saat Ini</th>
                        </tr>
                    </thead>
                    <tbody>
                        <tr>
                            <td>Saya dapat menjelaskan faktor yang memengaruhi tekanan hidrostatis.</td>
                            <td><select class="lkpd-select"><option>✅ Sudah</option><option>⏳ Belum</option></select></td>
                        </tr>
                        <tr>
                            <td>Saya dapat menghitung tekanan hidrostatis dan tekanan mutlak.</td>
                            <td><select class="lkpd-select"><option>✅ Sudah</option><option>⏳ Belum</option></select></td>
                        </tr>
                        <tr>
                            <td>Saya dapat menerapkan Hukum Pokok Hidrostatis pada pipa U.</td>
                            <td><select class="lkpd-select"><option>✅ Sudah</option><option>⏳ Belum</option></select></td>
                        </tr>
                        <tr>
                            <td>Saya dapat menghitung gaya apung dan berat semu.</td>
                            <td><select class="lkpd-select"><option>✅ Sudah</option><option>⏳ Belum</option></select></td>
                        </tr>
                        <tr>
                            <td>Saya dapat menentukan benda terapung, melayang, atau tenggelam.</td>
                            <td><select class="lkpd-select"><option>✅ Sudah</option><option>⏳ Belum</option></select></td>
                        </tr>
                        <tr>
                            <td>Saya mengerjakan LKPD ini sendiri dan jujur.</td>
                            <td><select class="lkpd-select"><option>✅ Sudah</option><option>⏳ Belum</option></select></td>
                        </tr>
                    </tbody>
                </table>

                <div class="lkpd-question">
                    <label for="refleksi-bingung">Bagian yang masih membuatku bingung:</label>
                    <input type="text" id="refleksi-bingung" class="lkpd-input" placeholder="Tuliskan bagian yang masih membingungkan jika ada...">
                </div>

                <button type="submit" class="btn-submit-lkpd">📤 Kumpulkan & Hitung Nilai LKPD Pertemuan 1</button>
            </form>

            <div id="lkpd-result" class="lkpd-result-box" style="display:none;"></div>
        `;
    } else {
        container.innerHTML = `
            <div class="ws-header">
                <h2>LKPD Pertemuan ${nomor}</h2>
                <span class="ws-tag">Pertemuan ${nomor}</span>
            </div>

            <div class="phenomenon-box" style="margin-bottom: 0;">
                <div class="phenomenon-visual">${nomor === 2 ? "🚢" : "💧"}</div>
                <div>
                    <strong>📌 Ruang Kerja Pertemuan ${nomor}</strong>
                    <p>Halaman kerja untuk Pertemuan ${nomor} sudah siap. Konten dan form interaktif Pertemuan ${nomor} akan dimasukkan di bagian ini.</p>
                </div>
            </div>
        `;
    }
}

function nilaiLKPD1(e) {
    e.preventDefault();

    let skor = 0;

    // 1. Cek Tabel Prediksi Lubang Botol (24 poin)
    if (document.getElementById("t-atas-tek").value === "kecil") skor += 4;
    if (document.getElementById("t-atas-jar").value === "terdekat") skor += 4;
    if (document.getElementById("t-tengah-tek").value === "sedang") skor += 4;
    if (document.getElementById("t-tengah-jar").value === "sedang") skor += 4;
    if (document.getElementById("t-bawah-tek").value === "besar") skor += 4;
    if (document.getElementById("t-bawah-jar").value === "terjauh") skor += 4;

    // 2. Cek Soal Hitungan Kegiatan 2 (32 poin)
    const ph = Number(document.getElementById("k2-ph").value);
    const pmutlak = Number(document.getElementById("k2-pmutlak").value);
    const pipau = Number(document.getElementById("k2-pipau").value);
    const jendela = Number(document.getElementById("k2-jendela").value);

    if (ph === 206000) skor += 8;
    if (pmutlak === 306000 || pmutlak === 307300) skor += 8;
    if (pipau === 8) skor += 8;
    if (jendela === 50000) skor += 8;

    // 3. Cek Soal Hitungan Kegiatan 6 Archimedes (24 poin)
    const fa = Number(document.getElementById("k3-fa").value);
    const vcelup = Number(document.getElementById("k3-vcelup").value);
    const cairanx = Number(document.getElementById("k3-cairanx").value);

    if (fa === 120) skor += 8;
    if (Math.abs(vcelup - 0.012) < 0.001) skor += 8;
    if (cairanx === 800) skor += 8;

    // 4. Cek Kelengkapan Dugaan & Uraian (20 poin)
    const d1 = document.getElementById("dugaan-1").value.trim().length;
    const d2 = document.getElementById("dugaan-2").value.trim().length;
    const u1 = document.getElementById("k1-alasan").value.trim().length;
    const u2 = document.getElementById("k2-bendungan").value.trim().length;
    const u3 = document.getElementById("k3-ballast").value.trim().length;

    if (d1 >= 8) skor += 4;
    if (d2 >= 8) skor += 4;
    if (u1 >= 8) skor += 4;
    if (u2 >= 8) skor += 4;
    if (u3 >= 8) skor += 4;

    let predikat = "Perlu Bimbingan";
    if (skor >= 86) predikat = "Sangat Baik";
    else if (skor >= 76) predikat = "Baik";
    else if (skor >= 66) predikat = "Cukup";

    const kelas = document.getElementById("kelas-siswa").value.trim();
    const kelompok = document.getElementById("kelompok-siswa").value.trim();

    // Kirim Nilai LKPD ke Dashboard Guru
    const daftarNilai = JSON.parse(localStorage.getItem("fisiq_rekap_nilai")) || [];
    const waktuSelesai = new Date().toLocaleString("id-ID", {
        day: "2-digit", month: "short", year: "numeric",
        hour: "2-digit", minute: "2-digit"
    });

    daftarNilai.unshift({
        nama: `${savedUser} (${kelas} - ${kelompok})`,
        jenis: "E-LKPD Pertemuan 1",
        benar: `${skor}/100 poin`,
        nilai: skor,
        poin: skor,
        predikat: predikat,
        waktu: waktuSelesai
    });
    localStorage.setItem("fisiq_rekap_nilai", JSON.stringify(daftarNilai));

    const resultDiv = document.getElementById("lkpd-result");
    resultDiv.style.display = "block";
    resultDiv.innerHTML = `
        <h3>✅ E-LKPD Pertemuan 1 Selesai Dinilai!</h3>
        <p>Nilai Akhir: <strong>${skor} / 100</strong> • Predikat Rubrik: <strong>${predikat}</strong></p>
        <p style="font-size: 0.85rem; margin-top: 8px;">
            <strong>Kunci Hitungan:</strong> Ph penyelam = 206.000 Pa | P mutlak = 306.000 Pa | Tinggi air Pipa U = 8 cm | 
            Gaya jendela = 50.000 N | FA balok = 120 N (V tercelup = 0,012 m³) | ρ cairan X = 800 kg/m³.
        </p>
        <small style="display:block; margin-top:6px;">Hasil pengerjaanmu sudah otomatis tercatat di halaman Dashboard Guru.</small>
    `;
    resultDiv.scrollIntoView({ behavior: "smooth" });
}

// Baca parameter pertemuan dari URL jika dibuka dari Beranda
const urlParamsLKPD = new URLSearchParams(window.location.search);
const pLKPD = Number(urlParamsLKPD.get("pertemuan")) || 1;
pilihLKPD(pLKPD);