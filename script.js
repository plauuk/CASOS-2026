/* =========================================================
   CALON OSIS — DATA & INTERAKSI
   Edit daftar peserta dan link grup pada bagian yang ditandai.
   ========================================================= */

/* 1. DATABASE PESERTA
   Kode akses 5 digit bersifat pribadi untuk setiap peserta.
   Kelas lima peserta TIDAK LOLOS belum diberikan, jadi className
   dikosongkan dan sementara tidak dicocokkan sampai kelas tersedia.
*/
const peserta = [
  { name: "Nur Kharida Rana Laina", className: "XAKL", accessCode: "83721", status: "LOLOS" },
  { name: "Andra Yakilah Ilham", className: "XDKV", accessCode: "49268", status: "LOLOS" },
  { name: "Khalifatu Zannah", className: "XMP2", accessCode: "61593", status: "LOLOS" },
  { name: "Chelsiana Pramudita", className: "XAKL", accessCode: "27485", status: "LOLOS" },
  { name: "Rizki Aditia", className: "XAKL", accessCode: "95831", status: "LOLOS" },
  { name: "Nisrina Keyla Cecillia", className: "XMP1", accessCode: "36174", status: "LOLOS" },
  { name: "Hana Hema Melani", className: "XMP1", accessCode: "72946", status: "LOLOS" },
  { name: "Anisa Al Choriyah", className: "XMP2", accessCode: "58317", status: "LOLOS" },
  { name: "Dea Amelia Ramadhani", className: "XAKL", accessCode: "14682", status: "LOLOS" },
  { name: "Muhammad Reyhan Dzhuhriansyah", className: "XTKJ", accessCode: "90457", status: "LOLOS" },
  { name: "Klayrina Umaniah", className: "XMP2", accessCode: "43816", status: "LOLOS" },
  { name: "Muhammad Ulul Azmi Fatohna", className: "XDKV", accessCode: "67239", status: "LOLOS" },
  { name: "Raina Zakiah", className: "XMP2", accessCode: "81564", status: "TIDAK LOLOS" },
  { name: "Nazwa Fadhila", className: "XMP2", accessCode: "29371", status: "LOLOS" },
  { name: "Rahel Aprilia", className: "XMP2", accessCode: "54728", status: "TIDAK LOLOS" },
  { name: "Salsabila", className: "XMP2", accessCode: "76195", status: "TIDAK LOLOS" },
  { name: "Aprilia Indah Pertiwi", className: "XMP2", accessCode: "32984", status: "TIDAK LOLOS" }
];

/* 2. LINK GRUP
   Ganti URL di bawah dengan link undangan WhatsApp yang benar.
*/
const LINK_GRUP_LOLOS = "https://chat.whatsapp.com/G6geklsLUoKHkWaQ1EFCKK?s=cl&p=a&iam=2";

/* 3. PENGATURAN LOADING
   Ubah angka 5 jika ingin durasi loading berbeda.
*/
const DURASI_LOADING_DETIK = 5;

/* 4. ELEMEN HALAMAN — tidak perlu diubah */
const form = document.getElementById("lookupForm");
const nameInput = document.getElementById("fullName");
const classInput = document.getElementById("className");
const accessCodeInput = document.getElementById("accessCode");
const errorMessage = document.getElementById("errorMessage");

const formScreen = document.getElementById("formScreen");
const loadingScreen = document.getElementById("loadingScreen");
const acceptedScreen = document.getElementById("acceptedScreen");
const rejectedScreen = document.getElementById("rejectedScreen");

const countdown = document.getElementById("countdown");
const countdownText = document.getElementById("countdownText");
const progressBar = document.getElementById("progressBar");

/* Pasang link grup ke tombol pada masing-masing halaman hasil */
const acceptedGroupLink = document.getElementById("acceptedGroupLink");

if (acceptedGroupLink) {
  acceptedGroupLink.href = LINK_GRUP_LOLOS;
}

/* 5. FUNGSI BANTU UNTUK MENYAMAKAN PENULISAN
   Contoh: "X-AKL", "xakl", dan "XAKL" dianggap sama.
*/
function normalisasi(teks) {
  return teks.trim().toLocaleLowerCase("id-ID")
    .replace(/\s+/g, "")
    .replace(/-/g, "");
}

function tampilkanHalaman(halamanAktif) {
  [formScreen, loadingScreen, acceptedScreen, rejectedScreen]
    .forEach(halaman => halaman.classList.remove("active"));
  halamanAktif.classList.add("active");
}

/* 6. PROSES PENGECEKAN FORM */
form.addEventListener("submit", function(event) {
  event.preventDefault();
  errorMessage.textContent = "";

  const nama = nameInput.value.trim();
  const kelas = classInput.value.trim();
  const kodeAkses = accessCodeInput.value.trim();

  if (!nama || !kelas || !kodeAkses) {
    errorMessage.textContent = "Nama lengkap, kelas, dan kode akses wajib diisi.";
    return;
  }

  if (!/^\d{5}$/.test(kodeAkses)) {
    errorMessage.textContent = "Kode akses harus terdiri dari 5 angka.";
    return;
  }

  const namaNormal = normalisasi(nama);
  const kelasNormal = normalisasi(kelas);

  const hasil = peserta.find(orang => {
    const namaCocok = normalisasi(orang.name) === namaNormal;
    const kodeCocok = orang.accessCode === kodeAkses;

    // Jika kelas peserta belum tersedia di data, kelas yang diketik
    // tetap wajib diisi, tetapi belum dapat diverifikasi.
    const kelasCocok = orang.className === "" ||
      normalisasi(orang.className) === kelasNormal;

    return namaCocok && kelasCocok && kodeCocok;
  });

  if (!hasil) {
    errorMessage.textContent = "Data tidak cocok. Periksa kembali nama, kelas, dan kode akses pribadi kamu.";
    return;
  }

  // Hasil ditemukan: tampilkan loading 5 detik dahulu.
  jalankanLoading(hasil.status);
});

/* 7. ANIMASI HITUNG MUNDUR 5 DETIK */
function jalankanLoading(statusHasil) {
  tampilkanHalaman(loadingScreen);

  let sisaWaktu = DURASI_LOADING_DETIK;
  countdown.textContent = sisaWaktu;
  countdownText.textContent = sisaWaktu;
  progressBar.style.transition = "none";
  progressBar.style.width = "0%";

  // Paksa browser menerapkan kondisi awal progress bar.
  void progressBar.offsetWidth;
  progressBar.style.transition = `width ${DURASI_LOADING_DETIK}s linear`;
  progressBar.style.width = "100%";

  const interval = setInterval(() => {
    sisaWaktu -= 1;
    countdown.textContent = Math.max(sisaWaktu, 0);
    countdownText.textContent = Math.max(sisaWaktu, 0);

    if (sisaWaktu <= 0) {
      clearInterval(interval);
      if (statusHasil === "LOLOS") {
        tampilkanHalaman(acceptedScreen);
      } else {
        tampilkanHalaman(rejectedScreen);
      }
    }
  }, 1000);
}

/* 8. TOMBOL KEMBALI KE FORM */
document.querySelectorAll("[data-back]").forEach(tombol => {
  tombol.addEventListener("click", function() {
    form.reset();
    errorMessage.textContent = "";
    tampilkanHalaman(formScreen);
  });
});
